/*
 * ============================================================
 *  POSTHEAT — CONTENU DU SITE
 *  C'est le SEUL fichier à modifier pour ajouter un concert,
 *  une vidéo, un morceau ou une photo.
 * ============================================================
 */

/* ---------- CONCERTS ----------
 * date    : format AAAA-MM-JJ
 * heure   : "21h"
 * affiche : chemin vers l'image (facultatif)
 * Les concerts sont triés automatiquement : les prochains en haut,
 * puis les derniers concerts passés.
 */
const CONCERTS = [
  {
    date: "2026-04-25",
    heure: "21h",
    lieu: "Le Comptoir des Amis",
    ville: "Flourens (31)",
    description: "Soirée rock ! Au programme : Nirvana, Téléphone, AC/DC, Rita Mitsouko, Guns N' Roses, U2, No Doubt, Green Day…",
    affiche: "assets/images/affiche-comptoir-des-amis.jpg"
  }
  // Exemple pour ajouter un concert :
  // ,{ date: "2027-02-14", heure: "20h30", lieu: "Nom du bar", ville: "Toulouse (31)", description: "…", affiche: "assets/images/mon-affiche.jpg" }
];

/* ---------- VIDÉOS ----------
 * Deux possibilités :
 *  - une vidéo YouTube : youtube: "IDENTIFIANT" (ex. pour https://www.youtube.com/watch?v=abc123 → "abc123")
 *  - un fichier local  : fichier: "assets/videos/mon-clip.mp4"
 */
const VIDEOS = [
  // { titre: "Live au Comptoir des Amis", date: "2026-04-25", youtube: "abc123" },
  // { titre: "Répétition", date: "2026-03-10", fichier: "assets/videos/repetition.mp4" }
];

/* ---------- AUDIO ----------
 * Déposer les fichiers dans assets/audio/
 * fichier : le WAV (proposé au téléchargement)
 * ecoute  : version MP3 légère, utilisée par le lecteur (facultatif ;
 *           sans elle, le lecteur lit directement le WAV)
 *   Pour créer le MP3 : ffmpeg -i morceau.wav -codec:a libmp3lame -b:a 192k morceau.mp3
 */
const AUDIO = [
  { titre: "C'est comme ça (reprise Rita Mitsouko)", fichier: "assets/audio/c_est_comme_ça-rita_mitsouko.wav", ecoute: "assets/audio/c_est_comme_ça-rita_mitsouko.mp3" },
  { titre: "Just a Girl (reprise No Doubt)", fichier: "assets/audio/just_a_girl-no_doubt.wav", ecoute: "assets/audio/just_a_girl-no_doubt.mp3" },
  { titre: "Lambé an dro (reprise Matmatah)", fichier: "assets/audio/lambé_an_dro-matmatah.wav", ecoute: "assets/audio/lambé_an_dro-matmatah.mp3" }
  // ,{ titre: "Highway to Hell (reprise AC/DC)", fichier: "assets/audio/highway-to-hell.wav", info: "Live — 25/04/2026" }
];

/* ---------- PHOTOS ----------
 * Déposer les images dans assets/photos/ (JPEG conseillé, ~1600 px de large)
 */
const PHOTOS = [
  { fichier: "assets/images/affiche-comptoir-des-amis.jpg", legende: "Affiche — Le Comptoir des Amis, Flourens, 25/04/2026" }
  // ,{ fichier: "assets/photos/concert-01.jpg", legende: "Le Comptoir des Amis — 25/04/2026" }
];
