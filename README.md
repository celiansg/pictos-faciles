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

Sur une tablette qui possède une voix française, le bouton Lire utilise d’abord cette voix système pour obtenir une prononciation vraiment française. ElevenLabs reste disponible en secours avec Sarah, une voix féminine intégrée autorisée par l’API gratuite, et le modèle multilingue. Le serveur conserve la clé API hors du navigateur.

## Pictogrammes ARASAAC

Les cartes utilisent les pictogrammes officiels ARASAAC depuis leur CDN public. Une nouvelle carte recherche automatiquement le premier pictogramme correspondant à son libellé dans l’API française ARASAAC.

Attribution affichée dans l’application : « Pictogrammes : Sergio Palao · Origine : ARASAAC · Licence CC BY-NC-SA · Propriété du Gouvernement d’Aragon ».

## Déploiement Vercel

Le fichier `api/speech.js` est une fonction Vercel qui garde la clé ElevenLabs côté serveur. Après avoir importé le dépôt, ajoute dans les variables d’environnement Vercel :

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID` — facultatif, `EXAVITQu4vr4xnSDxMaL` par défaut (voix féminine intégrée Sarah)
- `ELEVENLABS_MODEL_ID` — facultatif, `eleven_multilingual_v2` par défaut

Ne publie jamais le fichier `.env` ni ta clé API dans le dépôt ou dans le navigateur.
