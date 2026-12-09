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

Le bouton Lire utilise une voix française féminine du système de la tablette et attend son chargement avant de parler. Il ne bascule pas vers une voix anglaise. Si aucune voix française féminine n’est installée, l’application affiche un message et conseille d’installer par exemple la voix Amélie. L’API ElevenLabs reste préparée pour une future voix française de bibliothèque avec une formule compatible.

## Pictogrammes ARASAAC

Les cartes utilisent les pictogrammes officiels ARASAAC depuis leur CDN public. Une nouvelle carte recherche automatiquement le premier pictogramme correspondant à son libellé dans l’API française ARASAAC.

Attribution affichée dans l’application : « Pictogrammes : Sergio Palao · Origine : ARASAAC · Licence CC BY-NC-SA · Propriété du Gouvernement d’Aragon ».

## Déploiement Vercel

Le fichier `api/speech.js` est une fonction Vercel qui garde la clé ElevenLabs côté serveur. Après avoir importé le dépôt, ajoute dans les variables d’environnement Vercel :

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID` — facultatif, `EXAVITQu4vr4xnSDxMaL` par défaut (voix féminine intégrée Sarah)
- `ELEVENLABS_MODEL_ID` — facultatif, `eleven_multilingual_v2` par défaut

Ne publie jamais le fichier `.env` ni ta clé API dans le dépôt ou dans le navigateur.
