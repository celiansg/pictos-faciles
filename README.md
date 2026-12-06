# Pictos Faciles

Version tablette d’une application de communication par pictogrammes.

## Activer la voix ElevenLabs

1. Copie `.env.example` vers `.env`.
2. Remplace `YOUR_ELEVENLABS_API_KEY` par ta clé ElevenLabs.
3. Lance le serveur :

```bash
node local/server.js
```

4. Ouvre [http://localhost:4174](http://localhost:4174).

La voix par défaut est `Sylvie – modelage pédagogique`, une voix féminine française claire. Le serveur conserve la clé API hors du navigateur. Si ElevenLabs n’est pas configuré, le bouton Lire utilise temporairement la voix locale du navigateur.

## Déploiement Vercel

Le fichier `api/speech.js` est une fonction Vercel qui garde la clé ElevenLabs côté serveur. Après avoir importé le dépôt, ajoute dans les variables d’environnement Vercel :

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID` — facultatif, `3Der36ngGviAduIH23jl` par défaut
- `ELEVENLABS_MODEL_ID` — facultatif, `eleven_multilingual_v2` par défaut

Ne publie jamais le fichier `.env` ni ta clé API dans le dépôt ou dans le navigateur.
