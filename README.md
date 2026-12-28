# Postheat — site web du groupe

Site statique (HTML/CSS/JS, sans dépendance) du groupe de rock **Postheat**, compatible ordinateur et mobile.

## Pages
| Page | Fichier |
|---|---|
| Accueil (derniers concerts) | `index.html` |
| Le groupe (présentation, style musical) | `groupe.html` |
| Vidéos | `videos.html` |
| Audio (fichiers WAV) | `audio.html` |
| Photos des concerts | `photos.html` |

## Ajouter du contenu
Tout le contenu (concerts, vidéos, morceaux, photos) se modifie dans **un seul fichier : `js/data.js`**.

1. Déposez vos fichiers dans le bon dossier :
   - `assets/photos/` pour les photos (JPEG, ~1600 px de large conseillé)
   - `assets/audio/` pour les fichiers `.wav`
   - `assets/videos/` pour les vidéos `.mp4` (ou utilisez YouTube)
   - `assets/images/` pour les affiches
2. Ajoutez une ligne dans la liste correspondante de `js/data.js` (des exemples en commentaire sont fournis).
   Pour l'audio, créez aussi une version MP3 légère pour l'écoute (`ffmpeg -i morceau.wav -codec:a libmp3lame -b:a 192k morceau.mp3`) et indiquez-la dans le champ `ecoute` ; le WAV reste proposé au téléchargement.

Les concerts sont triés automatiquement : « À venir » en premier, puis les concerts passés.

> ⚠️ GitHub refuse les fichiers de plus de 100 Mo et un dépôt doit idéalement rester sous 1 Go.
> Les fichiers WAV étant lourds (~10 Mo par minute), préférez des extraits courts, ou hébergez les vidéos sur YouTube.

## À personnaliser
- Les musiciens sont listés dans `groupe.html` (section « Les musiciens »).
- Les coordonnées de contact dans le pied de page.

## Mise en ligne (GitHub Pages)
Dans le dépôt GitHub : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)`**.
Le site sera disponible à l'adresse `https://<compte>.github.io/postheat/`.

## Tester en local
Ouvrir simplement `index.html` dans un navigateur.
