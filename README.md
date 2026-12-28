# Postheat — site web du groupe

Site statique (HTML/CSS/JS, sans dépendance) du groupe de rock **Postheat**, compatible ordinateur et mobile.

## Pages
| Page | Fichier |
|---|---|
| Accueil (derniers concerts) | `index.html` |
| Le groupe (présentation, style musical) | `groupe.html` |
| Vidéos | `videos.html` |
| Audio (MP3) | `audio.html` |
| Photos des concerts | `photos.html` |

## Ajouter du contenu
Tout le contenu (concerts, vidéos, morceaux, photos) se modifie dans **un seul fichier : `js/data.js`**.

1. Déposez vos fichiers dans le bon dossier :
   - `assets/photos/` pour les photos (JPEG, ~1600 px de large conseillé)
   - `assets/audio/` pour les fichiers `.mp3`
   - `assets/videos/` pour les vidéos `.mp4` (ou utilisez YouTube)
   - `assets/images/` pour les affiches
2. Ajoutez une ligne dans la liste correspondante de `js/data.js` (des exemples en commentaire sont fournis).
   Pour l'audio, convertissez vos WAV en MP3 (`ffmpeg -i morceau.wav -codec:a libmp3lame -b:a 192k morceau.mp3`) : les fichiers `.wav` sont ignorés par git (`.gitignore`) et ne sont pas publiés.

Les concerts sont triés automatiquement : « À venir » en premier, puis les concerts passés.

> ⚠️ GitHub refuse les fichiers de plus de 100 Mo et un dépôt doit idéalement rester sous 1 Go :
> publiez l'audio en MP3 et hébergez de préférence les vidéos sur YouTube.

## À personnaliser
- Les musiciens sont listés dans `groupe.html` (section « Les musiciens »).
- L'email de contact du pied de page est protégé contre les robots : il est écrit à l'envers dans les attributs `data-u` (partie avant @) et `data-d` (domaine) de chaque page, puis reconstitué par `js/main.js`.

## Mise en ligne (GitHub Pages)
Dans le dépôt GitHub : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)`**.
Le site sera disponible à l'adresse `https://<compte>.github.io/postheat/`.

## Tester en local
Ouvrir simplement `index.html` dans un navigateur.
