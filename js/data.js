/*
 * ============================================================
 *  POSTHEAT — CONTENU DU SITE
 *  C'est le SEUL fichier à modifier pour ajouter un concert,
 *  une vidéo, un morceau ou une photo.
 * ============================================================
 */

/* ---------- CONCERTS ----------
 * date    : format AAAA-MM-JJ
 * affiche : chemin vers l'image (facultatif)
 * heure   : "21h" (facultative)
 * videos  : true pour afficher un lien vers la page Vidéos (facultatif)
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
    affiche: "assets/images/affiche-comptoir-des-amis.jpg",
    videos: true
  },
  {
    date: "2026-07-18",
    heure: "17h",
    lieu: "Festival Drémil-In-Rock",
    ville: "Drémil-Lafage (31)",
    description: "3e édition du festival : rassemblement de voitures et motos anciennes, démonstration de stunt et concerts. Post Heat a ouvert la soirée, suivi de In Rock, Charly Legend of Rock & Roll et Otto, le French Toto Tribute.",
    affiche: "assets/images/dremil-in-rock-2026.jpg"
  },
  {
    date: "2025-07-13",
    heure: "17h",
    lieu: "Festival Drémil-In-Rock",
    ville: "Drémil-Lafage (31)",
    description: "2e édition du festival. Post Heat a ouvert la soirée, suivi de Mississippi Kids, Wild Karma et Atomik Blood. Au programme de notre set notamment : 99 Luftballons (Nena / Goldfinger), Ça, c'est vraiment toi (Téléphone)…",
    affiche: "assets/images/dremil-in-rock-2025.jpg",
    videos: true
  },
  {
    date: "2024-07-14",
    lieu: "Festival Drémil-In-Rock",
    ville: "Drémil-Lafage (31)",
    description: "Concert du 14 juillet au festival Drémil-In-Rock. Au programme notamment : Ici Paris (Noir Désir), Self Esteem (The Offspring)…",
    videos: true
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
  // Concert du 25/04/2026 au Comptoir des Amis (Flourens)
  { titre: "Call Me (reprise Blondie) — live au Comptoir des Amis", date: "2026-04-25", youtube: "qvC1f7LbTYY" },
  { titre: "Lambé an dro (reprise Matmatah) — live au Comptoir des Amis", date: "2026-04-25", youtube: "qWdt1M5TQGM" },
  { titre: "Lonely Boy (reprise The Black Keys) — live au Comptoir des Amis", date: "2026-04-25", youtube: "mjisPGHto9A" },
  { titre: "L'homme pressé (reprise Noir Désir) — live au Comptoir des Amis", date: "2026-04-25", youtube: "4TD7u7SMheI" },

  // Festival Drémil-In-Rock — 13/07/2025
  { titre: "99 Luftballons (reprise Nena / Goldfinger) — live au festival Drémil-In-Rock", date: "2025-07-13", youtube: "Cdm8QfwoY1s" },
  { titre: "Ça, c'est vraiment toi (reprise Téléphone) — live au festival Drémil-In-Rock", date: "2025-07-13", youtube: "dGgMf3pA3Dw" },

  // Festival Drémil-In-Rock — 14/07/2024
  { titre: "Ici Paris (reprise Noir Désir) — live au festival Drémil-In-Rock", date: "2024-07-14", youtube: "WESUUANVK4E" },
  { titre: "Self Esteem (reprise The Offspring) — live au festival Drémil-In-Rock", date: "2024-07-14", youtube: "lfEsQhtVufo" }
];

/* ---------- AUDIO ----------
 * Déposer les fichiers MP3 dans assets/audio/ (les WAV ne sont pas publiés : trop lourds)
 *   Pour créer le MP3 à partir d'un WAV :
 *   ffmpeg -i morceau.wav -codec:a libmp3lame -b:a 192k morceau.mp3
 */
const AUDIO = [
  { titre: "C'est comme ça (reprise Rita Mitsouko)", fichier: "assets/audio/c_est_comme_ça-rita_mitsouko.mp3" },
  { titre: "Just a Girl (reprise No Doubt)", fichier: "assets/audio/just_a_girl-no_doubt.mp3" },
  { titre: "Lambé an dro (reprise Matmatah)", fichier: "assets/audio/lambé_an_dro-matmatah.mp3" }
  // ,{ titre: "Highway to Hell (reprise AC/DC)", fichier: "assets/audio/highway-to-hell.mp3", info: "Live — 25/04/2026" }
];

/* ---------- PHOTOS ----------
 * Déposer les images dans assets/photos/ (JPEG conseillé, ~1600 px de large)
 */
const PHOTOS = [
  { fichier: "assets/images/dremil-in-rock-2026.jpg", legende: "Affiche — Festival Drémil-In-Rock, Drémil-Lafage, 18/07/2026" },
  { fichier: "assets/images/affiche-comptoir-des-amis.jpg", legende: "Affiche — Le Comptoir des Amis, Flourens, 25/04/2026" },
  { fichier: "assets/images/dremil-in-rock-2025.jpg", legende: "Affiche — Festival Drémil-In-Rock, Drémil-Lafage, 13/07/2025" }
  // ,{ fichier: "assets/photos/concert-01.jpg", legende: "Le Comptoir des Amis — 25/04/2026" }
];
