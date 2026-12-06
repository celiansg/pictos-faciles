// Sarah is a built-in female voice that remains available to API users on the
// free plan. French is rendered through the multilingual model below.
const DEFAULT_VOICE_ID = "EXAVITQu4vr4xnSDxMaL";
const DEFAULT_MODEL_ID = "eleven_multilingual_v2";

module.exports = async function speechHandler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Méthode non autorisée" });
    return;
  }

  if (!process.env.ELEVENLABS_API_KEY) {
    res.status(503).json({
      error: "ELEVENLABS_API_KEY n’est pas configurée dans Vercel",
    });
    return;
  }

  const body = await getBody(req);
  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    res.status(400).json({ error: "Le texte à lire est vide" });
    return;
  }
  if (text.length > 500) {
    res.status(413).json({ error: "La phrase est trop longue" });
    return;
  }

  const voiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const modelId = process.env.ELEVENLABS_MODEL_ID || DEFAULT_MODEL_ID;
  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`;
  const elevenResponse = await fetch(endpoint, {
    method: "POST",
    headers: {
      Accept: "audio/mpeg",
      "Content-Type": "application/json",
      "xi-api-key": process.env.ELEVENLABS_API_KEY,
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: {
        stability: 0.72,
        similarity_boost: 0.82,
        style: 0.12,
        use_speaker_boost: true,
      },
    }),
  });

  if (!elevenResponse.ok) {
    console.error("ElevenLabs API error", elevenResponse.status, await elevenResponse.text());
    res.status(502).json({ error: "ElevenLabs a refusé la synthèse" });
    return;
  }

  const audio = Buffer.from(await elevenResponse.arrayBuffer());
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", elevenResponse.headers.get("content-type") || "audio/mpeg");
  res.status(200).send(audio);
};

async function getBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");

  let raw = "";
  for await (const chunk of req) raw += chunk;
  return JSON.parse(raw || "{}");
}
