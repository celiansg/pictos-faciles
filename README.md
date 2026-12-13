# Pictos Faciles

Version tablette d’une application de communication par pictogrammes.

## Voix française sans limite

La voix du bouton « Lire » utilise Piper TTS directement dans le navigateur, avec le modèle français féminin `fr_FR-siwis-medium`.

- aucune clé API ;
- aucune requête envoyée pour synthétiser la phrase ;
- aucune limite de phrases ;
- fonctionnement hors ligne après le premier téléchargement du modèle vocal (environ 63 Mo).
- si le modèle met trop longtemps à se charger, l’application bascule automatiquement vers une voix française disponible dans la tablette au lieu de rester bloquée.

Le navigateur doit simplement charger l’application une première fois avec Internet pour télécharger le modèle. Le serveur local reste disponible pour tester l’interface :

```bash
node local/server.js
```

Ouvre [http://localhost:4174](http://localhost:4174).

Le modèle Piper est une voix open source française. Il est chargé depuis le catalogue Piper puis exécuté sur la tablette ; le texte de la phrase n’est pas envoyé à un service de synthèse.

## Utilisation quotidienne

- les messages essentiels (« Non », « Stop », « Aide-moi », « Pause »…) restent toujours accessibles, même quand les raccourcis secondaires sont masqués ;
- le bouton « Urgence » propose des phrases immédiatement montrables et les lit avec la voix française ;
- chaque mot de la phrase peut être retiré directement en touchant sa pastille ; « Répéter » relit la dernière phrase ;
- le cadenas masque les commandes de configuration ; un appui maintenu 3 secondes permet de déverrouiller la planche ;
- les cartes peuvent être déplacées et ajoutées aux favoris en mode « Modifier les cartes » ;
- des flèches permettent aussi de réordonner les cartes sans avoir besoin de glisser-déposer ;
- les cartes utilisées récemment et les favoris apparaissent au-dessus des catégories ;
- le « Mode calme » masque les éléments secondaires et désactive les animations sans retirer les messages essentiels ;
- les réglages permettent de ralentir ou d’accélérer la voix ;
- une planche complète peut être exportée puis importée sur une autre tablette ;
- l’application peut être installée comme application hors connexion grâce au mode PWA.

## Pictogrammes ARASAAC

Les cartes utilisent les pictogrammes officiels ARASAAC depuis leur CDN public. Une nouvelle carte recherche automatiquement le premier pictogramme correspondant à son libellé dans l’API française ARASAAC.

Attribution affichée dans l’application : « Pictogrammes : Sergio Palao · Origine : ARASAAC · Licence CC BY-NC-SA · Propriété du Gouvernement d’Aragon ».

## Déploiement Vercel

La voix Piper ne nécessite aucune variable d’environnement Vercel. Les anciens fichiers `api/speech.js` et `.env.example` sont conservés pour référence, mais le bouton Lire utilise désormais Piper local.
