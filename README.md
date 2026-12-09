# Pictos Faciles

Version tablette d’une application de communication par pictogrammes.

## Voix française sans limite

La voix du bouton « Lire » utilise Piper TTS directement dans le navigateur, avec le modèle français féminin `fr_FR-siwis-medium`.

- aucune clé API ;
- aucune requête envoyée pour synthétiser la phrase ;
- aucune limite de phrases ;
- fonctionnement hors ligne après le premier téléchargement du modèle vocal (environ 63 Mo).

Le navigateur doit simplement charger l’application une première fois avec Internet pour télécharger le modèle. Le serveur local reste disponible pour tester l’interface :

```bash
node local/server.js
```

Ouvre [http://localhost:4174](http://localhost:4174).

Le modèle Piper est une voix open source française. Il est chargé depuis le catalogue Piper puis exécuté sur la tablette ; le texte de la phrase n’est pas envoyé à un service de synthèse.

## Pictogrammes ARASAAC

Les cartes utilisent les pictogrammes officiels ARASAAC depuis leur CDN public. Une nouvelle carte recherche automatiquement le premier pictogramme correspondant à son libellé dans l’API française ARASAAC.

Attribution affichée dans l’application : « Pictogrammes : Sergio Palao · Origine : ARASAAC · Licence CC BY-NC-SA · Propriété du Gouvernement d’Aragon ».

## Déploiement Vercel

La voix Piper ne nécessite aucune variable d’environnement Vercel. Les anciens fichiers `api/speech.js` et `.env.example` sont conservés pour référence, mais le bouton Lire utilise désormais Piper local.
