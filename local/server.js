const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const { URL } = require("node:url");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT || 4174);
const DEFAULT_VOICE_ID = "3Der36ngGviAduIH23jl";
const DEFAULT_MODEL_ID = "eleven_multilingual_v2";

loadDotEnv(path.join(ROOT, ".env"));

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    if (req.method === "POST" && requestUrl.pathname === "/api/speech") {
      await handleSpeech(req, res);
      return;
    }

    if (req.method === "GET" && requestUrl.pathname === "/api/arasaac") {
      await handleArasaac(requestUrl, res);
      return;
    }

    if (req.method === "GET" && requestUrl.pathname === "/api/health") {
      sendJson(res, 200, {
        ok: true,
        elevenLabsConfigured: Boolean(process.env.ELEVENLABS_API_KEY),
        voiceId: process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID,
      });
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      sendJson(res, 405, { error: "Méthode non autorisée" });
      return;
    }

    await serveStatic(requestUrl.pathname, res, req.method === "HEAD");
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Erreur serveur" });
  }
});

async function handleSpeech(req, res) {
  if (!process.env.ELEVENLABS_API_KEY) {
    sendJson(res, 503, {
      error: "ELEVENLABS_API_KEY n’est pas configurée dans le fichier .env",
    });
    return;
  }

  const body = await readJson(req);
  const text = typeof body.text === "string" ? body.text.trim() : "";
  if (!text) {
    sendJson(res, 400, { error: "Le texte à lire est vide" });
    return;
  }
  if (text.length > 500) {
    sendJson(res, 413, { error: "La phrase est trop longue" });
    return;
  }

  const voiceId = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
  const modelId = process.env.ELEVENLABS_MODEL_ID || DEFAULT_MODEL_ID;
  const apiUrl = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`;
  const response = await fetch(apiUrl, {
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

  if (!response.ok) {
    const detail = await response.text();
    console.error("ElevenLabs API error", response.status, detail);
    sendJson(res, response.status, { error: "ElevenLabs a refusé la synthèse" });
    return;
  }

  const audio = Buffer.from(await response.arrayBuffer());
  res.writeHead(200, {
    "Cache-Control": "no-store",
    "Content-Length": audio.length,
    "Content-Type": response.headers.get("content-type") || "audio/mpeg",
  });
  res.end(audio);
}

async function handleArasaac(requestUrl, res) {
  const query = String(requestUrl.searchParams.get("q") || "").trim();
  if (!query) {
    sendJson(res, 400, { error: "La recherche ARASAAC est vide" });
    return;
  }
  if (query.length > 100) {
    sendJson(res, 413, { error: "La recherche ARASAAC est trop longue" });
    return;
  }

  const response = await fetch(`https://api.arasaac.org/v1/pictograms/fr/search/${encodeURIComponent(query)}`, {
    headers: { Accept: "application/json" },
  });
  const payload = await response.text();
  if (!response.ok) {
    console.error("ARASAAC search error", response.status, payload);
    sendJson(res, 502, { error: "ARASAAC ne répond pas pour le moment" });
    return;
  }
  res.writeHead(200, {
    "Cache-Control": "public, max-age=300",
    "Content-Type": "application/json; charset=utf-8",
  });
  res.end(payload);
}

async function serveStatic(pathname, res, headOnly) {
  const requestedPath = decodeURIComponent(pathname === "/" ? "/index.html" : pathname);
  const filePath = path.resolve(ROOT, `.${requestedPath}`);
  if (filePath !== ROOT && !filePath.startsWith(`${ROOT}${path.sep}`)) {
    sendJson(res, 403, { error: "Accès refusé" });
    return;
  }

  try {
    const stats = await fsp.stat(filePath);
    if (!stats.isFile()) throw new Error("Not a file");
    res.writeHead(200, { "Content-Type": MIME_TYPES[path.extname(filePath)] || "application/octet-stream" });
    if (headOnly) res.end();
    else res.end(await fsp.readFile(filePath));
  } catch {
    sendJson(res, 404, { error: "Fichier introuvable" });
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 10_000) req.destroy(new Error("Request too large"));
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

server.listen(PORT, () => {
  console.log(`Pictos Faciles disponible sur http://localhost:${PORT}`);
  console.log(`Voix ElevenLabs : ${process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID}`);
});
