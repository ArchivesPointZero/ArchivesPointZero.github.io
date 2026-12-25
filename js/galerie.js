// Galerie d'images des fiches : toutes les images de la fiche ouverte, avec flèches, vignettes et clavier.
// Remplace l'ancienne visionneuse « une seule image ». Fonctionne sur toutes les images de fiche
// (.season-figure img de la page Histoire, .act-img de la page Activité).

(() => {
  let items = [], cur = 0, gal = null, lastFocus = null;
  /* images cliquables d'une fiche : carte d'histoire, image de personnage/équipe, images de l'histoire, galerie, image d'activité */
  const IMG_SEL = ".season-figure img, .act-img, .profile-image img, .story-fig img, .evo img, .fiche-gal img";
  const FICHE_SEL = "#profilePage, #eventProfile, #glossaryProfile, #actProfile, .detail, article";

  /* ---- 1. quelles images pour la fiche ouverte ? ---- */
  function collect(img) {
    const src = img.getAttribute("src");
    /* Histoire : toutes les versions de carte de la saison ouverte */
    try {
      if (img.closest(".season-figure") && typeof mapsOf === "function" && (typeof LISTE !== "undefined" || typeof CH !== "undefined")) {
        /* LISTE = chapitres du mode ouvert (Battle Royale, OG, Reload, Blitz, Frénésie…) ; CH = ancien nom */
        const L = typeof LISTE !== "undefined" ? LISTE : CH;
        const c = L[curC], s = c.s[curS];
        const list = mapsOf(s).filter(m => m.img).map(m => ({
          src: m.img, alt: m.alt || "",
          label: `${c.n} · ${s.btn || s.nom}${typeof typeLabel === "function" ? typeLabel() : ""}`, sub: `${typeof mode !== "undefined" && mode === "rocket" ? "Map" : "Version"} ${m.v}`
        }));
        const i = list.findIndex(x => x.src === src);
        if (i >= 0) return { list, start: i };
      }
    } catch (e) { /* on retombe sur la méthode simple ci-dessous */ }
    /* Autres fiches (personnage, équipe, événement, glossaire, activité) : toutes les images de la fiche, dans l'ordre de la page */
    const box = img.closest(FICHE_SEL) || img.parentElement;
    const title = (box.querySelector("h3, h4") || {}).textContent || "";
    const seen = new Set(), imgs = [];
    /* fiche personnage / équipe / ville : la section « Galerie » contient déjà toutes les images, avec leurs légendes */
    const all = box.id === "profilePage" && box.querySelector(".fiche-gal");
    (all ? all.querySelectorAll("img") : box.querySelectorAll(IMG_SEL)).forEach(i => {
      const s = i.getAttribute("src");
      if (s && !seen.has(s)) { seen.add(s); imgs.push(i); }
    });
    const list = imgs.map((i, n) => {
      const cap = (i.closest("figure, button") || {}).querySelector ? ((i.closest("figure, button").querySelector("figcaption, span") || {}).textContent || "") : "";
      return { src: i.getAttribute("src"), alt: i.alt || "", label: title.trim() || "Image", sub: (cap || i.alt || "").trim() };
    });
    return { list, start: Math.max(0, imgs.findIndex(i => i.getAttribute("src") === src)) };
  }

  /* ---- 2. fenêtre ---- */
  function build() {
    gal = document.createElement("div");
    gal.id = "gal"; gal.hidden = true;
    gal.setAttribute("role", "dialog"); gal.setAttribute("aria-modal", "true"); gal.setAttribute("aria-label", "Galerie d'images");
    gal.innerHTML = `
      <div class="gal-top">
        <div class="gal-title"><b id="galTitle"></b><span id="galSub"></span></div>
        <span class="gal-count" id="galCount"></span>
        <a class="gal-full" id="galFull" target="_blank" rel="noopener">Voir en pleine taille</a>
        <button type="button" class="gal-close" id="galClose" aria-label="Fermer">×</button>
      </div>
      <div class="gal-stage">
        <button type="button" class="gal-nav gal-prev" id="galPrev" aria-label="Image précédente">‹</button>
        <img id="galImg" alt="">
        <button type="button" class="gal-nav gal-next" id="galNext" aria-label="Image suivante">›</button>
      </div>
      <div class="gal-strip" id="galStrip" role="listbox" aria-label="Toutes les images de la fiche"></div>`;
    document.body.appendChild(gal);
    gal.addEventListener("click", e => {
      if (e.target.id === "galClose" || e.target.classList.contains("gal-stage") || e.target.classList.contains("gal-top")) close();
      else if (e.target.id === "galPrev") go(-1);
      else if (e.target.id === "galNext") go(1);
      else { const t = e.target.closest("[data-gi]"); if (t) show(+t.dataset.gi); }
    });
    /* glisser du doigt sur mobile */
    let x0 = null;
    gal.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    gal.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });
  }
  const g = id => document.getElementById(id);

  function show(i) {
    if (!items.length) return;
    cur = (i + items.length) % items.length;
    const it = items[cur], img = g("galImg");
    img.classList.add("loading");
    img.onload = () => img.classList.remove("loading");
    img.onerror = () => { img.classList.remove("loading"); };
    img.src = it.src; img.alt = it.alt || it.label;
    g("galTitle").textContent = it.label;
    g("galSub").textContent = it.sub;
    g("galCount").textContent = items.length > 1 ? `${cur + 1} / ${items.length}` : "";
    g("galFull").href = it.src;
    g("galStrip").querySelectorAll("[data-gi]").forEach(b => {
      const on = +b.dataset.gi === cur;
      b.setAttribute("aria-selected", on);
      if (on) b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });
    /* on charge d'avance les voisines pour un passage instantané */
    [cur - 1, cur + 1].forEach(k => { if (items[(k + items.length) % items.length]) new Image().src = items[(k + items.length) % items.length].src; });
  }
  const go = d => show(cur + d);

  function open(list, start) {
    if (!gal) build();
    items = list; lastFocus = document.activeElement;
    const multi = items.length > 1;
    gal.classList.toggle("single", !multi);
    g("galStrip").innerHTML = multi ? items.map((it, i) =>
      `<button type="button" role="option" data-gi="${i}" aria-label="${esc(it.sub || it.label)}" aria-selected="false"><img src="${esc(it.src)}" alt="" loading="lazy" decoding="async"><span>${esc(it.sub || String(i + 1))}</span></button>`).join("") : "";
    gal.hidden = false;
    document.body.style.overflow = "hidden";
    show(start);
    g("galClose").focus();
  }
  function close() {
    if (!gal || gal.hidden) return;
    gal.hidden = true; g("galImg").removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---- 3. branchement : en phase de capture, pour passer avant l'ancienne visionneuse ---- */
  document.addEventListener("click", e => {
    if (!e.target.closest) return;
    let img = e.target.closest(IMG_SEL);
    if (!img) { const b = e.target.closest(".fiche-gal button"); if (b) img = b.querySelector("img"); }
    if (!img || !img.getAttribute("src")) return;
    e.stopPropagation(); e.preventDefault();
    const { list, start } = collect(img);
    if (list.length) open(list, start);
  }, true);

  document.addEventListener("keydown", e => {
    if (!gal || gal.hidden) return;
    if (e.key === "Escape") { e.stopPropagation(); close(); }
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(items.length - 1);
  }, true);
})();

/* Section « Galerie » d'une fiche, à partir d'une liste d'images : ["a.webp", {img:"b.webp", legende:"Texte"}, ...]
   Utilisation dans une fiche :  ${galSection(item.imgs)}   (ne renvoie rien si la liste est vide) */
function galSection(imgs, cls = "", titre = "Galerie") {
  const list = (imgs || []).map(x => typeof x === "string" ? { img: x } : x).filter(x => x && x.img);
  if (!list.length) return "";
  return `<section class="${cls}"><h4>${esc(titre)}</h4><div class="fiche-gal">${list.map(x =>
    `<button type="button" aria-label="Agrandir l'image${x.legende ? " : " + esc(x.legende) : ""}"><img src="${esc(x.img)}" alt="${esc(x.alt || x.legende || "")}" loading="lazy" decoding="async">${x.legende ? `<span>${esc(x.legende)}</span>` : ""}</button>`).join("")}</div></section>`;
}
