// Piper TTS runs locally in the browser with ONNX Runtime Web and WASM.
// The runtime files are loaded from public package CDNs; speech itself never
// leaves the tablet.
const PIPER_ORT_BASE = window.PIPER_ORT_BASE || "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.17.3/dist/";
const PIPER_PHONEMIZE_BASE = window.PIPER_PHONEMIZE_BASE || "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/";
const PIPER_CONFIG = { pad: "_", bos: "^", eos: "$", interspersePad: true, addBos: true, addEos: true };

ort.env.wasm.wasmPaths = PIPER_ORT_BASE;
ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;

let piperPhonemizerPromise;

function getPiperPhonemizer() {
  return piperPhonemizerPromise ||= (async () => {
    let output = [];
    const module = await createPiperPhonemize({
      print: (line) => output.push(JSON.parse(line)),
      printErr: (line) => console.warn("[Piper]", line),
      locateFile: (file) => `${PIPER_PHONEMIZE_BASE}${file}`,
    });

    return {
      phonemize(texts, language) {
        output = [];
        const code = module.callMain([
          "--espeak_data", "/espeak-ng-data",
          "--language", language,
          "--input", JSON.stringify(texts.map((text) => ({ text }))),
        ]);
        if (code !== 0) throw new Error(`Piper phonemization failed: ${code}`);
        return output;
      },
    };
  })();
}

function createPiperEngine(modelUrl, configUrl) {
  return Promise.all([
    fetch(modelUrl).then((response) => {
      if (!response.ok) throw new Error(`Piper model download failed: ${response.status}`);
      return response.arrayBuffer();
    }),
    fetch(configUrl).then((response) => {
      if (!response.ok) throw new Error(`Piper config download failed: ${response.status}`);
      return response.json();
    }),
  ]).then(async ([model, config]) => {
    const session = await ort.InferenceSession.create(model, { executionProviders: ["wasm"] });
    const inference = config.inference || {};
    const sampleRate = config.audio?.sample_rate || 22050;
    const language = config.espeak?.voice || "fr";

    async function infer(ids, options = {}) {
      const feeds = {
        input: new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
        input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
        scales: new ort.Tensor("float32", Float32Array.from([
          options.noiseScale ?? inference.noise_scale ?? 0.667,
          options.lengthScale ?? inference.length_scale ?? 1,
          options.noiseW ?? inference.noise_w ?? 0.8,
        ]), [3]),
      };
      if (options.speakerId != null) {
        feeds.sid = new ort.Tensor("int64", BigInt64Array.from([BigInt(options.speakerId)]), [1]);
      }
      return (await session.run(feeds)).output.data;
    }

    return {
      config,
      sampleRate,
      async speak(text, options = {}) {
        const phonemizer = await getPiperPhonemizer();
        const [{ phoneme_ids: ids }] = phonemizer.phonemize([text], language);
        const eos = config.phoneme_id_map[PIPER_CONFIG.eos][0];
        const sentences = [];
        let current = [];
        for (const id of ids) {
          current.push(id);
          if (id === eos) {
            sentences.push(current);
            current = [];
          }
        }
        if (current.length) sentences.push(current);

        const silence = new Float32Array(Math.round(sampleRate * (options.sentenceSilence ?? 0.16)));
        const chunks = [];
        for (const sentence of sentences) {
          chunks.push(await infer(sentence, options), silence);
        }
        const samples = new Float32Array(chunks.reduce((total, chunk) => total + chunk.length, 0));
        let offset = 0;
        for (const chunk of chunks) {
          samples.set(chunk, offset);
          offset += chunk.length;
        }
        return samples;
      },
      dispose() {
        session.release();
      },
    };
  });
}

function piperToWav(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset, value) => [...value].forEach((char, index) => view.setUint8(offset + index, char.charCodeAt(0)));
  write(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, "data");
  view.setUint32(40, samples.length * 2, true);
  for (let index = 0; index < samples.length; index += 1) {
    view.setInt16(44 + index * 2, Math.max(-1, Math.min(1, samples[index])) * 32767, true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

window.Piper = { createEngine: createPiperEngine, toWav: piperToWav };
