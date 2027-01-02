/* Postheat — scripts communs (menu mobile, affichage du contenu, visionneuse) */
(function () {
  "use strict";

  const MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function parseDate(iso) {
    const [a, m, j] = iso.split("-").map(Number);
    return new Date(a, m - 1, j);
  }
  function dateLongue(iso) {
    return parseDate(iso).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  function vide(msg) {
    return '<div class="vide">' + msg + "</div>";
  }

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  /* ---------- Adresse email protégée contre les robots ----------
   * L'adresse n'est jamais écrite en clair dans le HTML : ses deux parties
   * sont stockées à l'envers (data-u, data-d) et reconstituées ici. */
  const inverse = s => s.split("").reverse().join("");
  document.querySelectorAll("a.email[data-u][data-d]").forEach(a => {
    const adresse = inverse(a.dataset.u) + String.fromCharCode(64) + inverse(a.dataset.d);
    a.textContent = adresse;
    a.addEventListener("click", e => { e.preventDefault(); window.location.href = "mai" + "lto:" + adresse; });
    a.href = "#contact";
  });

  /* ---------- Année du pied de page ---------- */
  document.querySelectorAll("[data-annee]").forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- Visionneuse ---------- */
  let lbItems = [], lbIndex = 0, lb;
  function buildLightbox() {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML =
      '<button class="lb-close" aria-label="Fermer">×</button>' +
      '<button class="lb-prev" aria-label="Photo précédente">‹</button>' +
      '<img alt=""><p></p>' +
      '<button class="lb-next" aria-label="Photo suivante">›</button>';
    document.body.appendChild(lb);
    lb.querySelector(".lb-close").onclick = closeLb;
    lb.querySelector(".lb-prev").onclick = () => showLb(lbIndex - 1);
    lb.querySelector(".lb-next").onclick = () => showLb(lbIndex + 1);
    lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(lbIndex - 1);
      if (e.key === "ArrowRight") showLb(lbIndex + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", e => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }
  function showLb(i) {
    lbIndex = (i + lbItems.length) % lbItems.length;
    const it = lbItems[lbIndex];
    lb.querySelector("img").src = it.fichier;
    lb.querySelector("img").alt = it.legende || "";
    lb.querySelector("p").textContent = it.legende || "";
    const multi = lbItems.length > 1;
    lb.querySelector(".lb-prev").style.display = multi ? "" : "none";
    lb.querySelector(".lb-next").style.display = multi ? "" : "none";
  }
  function openLb(items, i) {
    if (!lb) buildLightbox();
    lbItems = items;
    showLb(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function closeLb() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------- Concerts ---------- */
  function carteConcert(c) {
    const d = parseDate(c.date);
    const aujourdhui = new Date(); aujourdhui.setHours(0, 0, 0, 0);
    const avenir = d >= aujourdhui;
    return (
      '<article class="concert">' +
        '<div class="concert-date"><span class="jour">' + d.getDate() + '</span><span class="mois">' + MOIS[d.getMonth()] +
        '</span><span class="annee">' + d.getFullYear() + "</span></div>" +
        "<div><h3>" + esc(c.lieu) + (avenir ? '<span class="badge avenir">À venir</span>' : '<span class="badge passe">Passé</span>') + "</h3>" +
        '<p class="meta">' + esc(c.ville) + " · " + esc(dateLongue(c.date)) + (c.heure ? " · " + esc(c.heure) : "") + "</p>" +
        (c.description ? "<p>" + esc(c.description) + "</p>" : "") +
        (c.videos ? '<p><a href="videos.html">▶ Voir les vidéos du concert</a></p>' : "") + "</div>" +
        (c.affiche ? '<div class="concert-affiche"><img src="' + esc(c.affiche) + '" alt="Affiche du concert au ' + esc(c.lieu) + '" loading="lazy" data-affiche></div>' : "") +
      "</article>"
    );
  }
  function renderConcerts(el) {
    const limite = parseInt(el.dataset.limite || "0", 10);
    const aujourdhui = new Date(); aujourdhui.setHours(0, 0, 0, 0);
    const liste = (typeof CONCERTS !== "undefined" ? CONCERTS : []).slice();
    const avenir = liste.filter(c => parseDate(c.date) >= aujourdhui).sort((a, b) => a.date.localeCompare(b.date));
    const passes = liste.filter(c => parseDate(c.date) < aujourdhui).sort((a, b) => b.date.localeCompare(a.date));
    let tous = avenir.concat(passes);
    if (limite) tous = tous.slice(0, limite);
    el.innerHTML = tous.length ? tous.map(carteConcert).join("") : vide("Aucun concert pour le moment… restez à l'écoute !");
    const affiches = tous.filter(c => c.affiche).map(c => ({ fichier: c.affiche, legende: c.lieu + " — " + c.ville + " — " + dateLongue(c.date) }));
    el.querySelectorAll("[data-affiche]").forEach((img, i) => img.addEventListener("click", () => openLb(affiches, i)));
  }

  /* ---------- Vidéos ---------- */
  function renderVideos(el) {
    const liste = typeof VIDEOS !== "undefined" ? VIDEOS : [];
    if (!liste.length) { el.innerHTML = vide("Les vidéos de nos concerts arrivent bientôt."); return; }
    el.innerHTML = liste.map(v => {
      const player = v.youtube
        ? '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtube) + '" title="' + esc(v.titre) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>'
        : '<video controls preload="metadata" playsinline src="' + esc(v.fichier) + '"></video>';
      return '<article class="media-card"><div class="video-frame">' + player + '</div><div class="body"><h3>' + esc(v.titre) + "</h3>" +
        (v.date ? '<p class="meta">' + esc(dateLongue(v.date)) + "</p>" : "") + "</div></article>";
    }).join("");
  }

  /* ---------- Audio ---------- */
  function renderAudio(el) {
    const liste = typeof AUDIO !== "undefined" ? AUDIO : [];
    if (!liste.length) { el.innerHTML = vide("Nos enregistrements seront bientôt disponibles ici."); return; }
    el.innerHTML = liste.map(a =>
      '<article class="piste"><h3>' + esc(a.titre) + "</h3>" + (a.info ? '<p class="meta" style="margin:0;color:var(--muted)">' + esc(a.info) + "</p>" : "") +
      '<audio controls preload="none" src="' + esc(a.fichier) + '"></audio>' +
      '<div class="actions"><a href="' + esc(a.fichier) + '" download>⬇ Télécharger le morceau (' + esc((a.fichier.split('.').pop() || '').toUpperCase()) + ')</a></div></article>'
    ).join("");
    // Un seul morceau joué à la fois
    const players = el.querySelectorAll("audio");
    players.forEach(p => p.addEventListener("play", () => players.forEach(o => { if (o !== p) o.pause(); })));
  }

  /* ---------- Photos ---------- */
  function renderPhotos(el) {
    const liste = typeof PHOTOS !== "undefined" ? PHOTOS : [];
    if (!liste.length) { el.innerHTML = vide("Les photos de nos concerts arrivent bientôt."); return; }
    el.innerHTML = liste.map((p, i) =>
      '<figure><button type="button" data-i="' + i + '" aria-label="Agrandir : ' + esc(p.legende) + '"><img src="' + esc(p.fichier) + '" alt="' + esc(p.legende) + '" loading="lazy"></button>' +
      (p.legende ? "<figcaption>" + esc(p.legende) + "</figcaption>" : "") + "</figure>"
    ).join("");
    el.querySelectorAll("button[data-i]").forEach(b => b.addEventListener("click", () => openLb(liste, +b.dataset.i)));
  }

  const rendus = { concerts: renderConcerts, videos: renderVideos, audio: renderAudio, photos: renderPhotos };
  document.querySelectorAll("[data-liste]").forEach(el => rendus[el.dataset.liste] && rendus[el.dataset.liste](el));
})();
