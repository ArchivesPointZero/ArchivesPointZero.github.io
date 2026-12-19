// Page Activité : cartes d'actualités (mises à jour Fortnite et activité du site) qui ouvrent chacune une fiche

const ACT_KINDS = { maj: "Mises à jour Fortnite", site: "Activité du site" };
let actFilter = "all";

const actDate = d => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const actSorted = () => [...ACTIVITE].sort((a, b) => b.d.localeCompare(a.d));
const actTag = a => `<span class="tag ${a.c === "maj" ? "gold" : ""}">${esc(ACT_KINDS[a.c] || a.c)}</span>${a.v ? `<span class="tag">${esc(a.v)}</span>` : ""}`;

/* liste : une carte par actualité */
function renderActivite() {
  const chips = [["all", "Tout"], ...Object.entries(ACT_KINDS)];
  $("#actf").innerHTML = chips.map(([k, label]) =>
    `<button type="button" data-act="${k}" aria-pressed="${actFilter === k}">${label}</button>`).join("");
  const items = actSorted().filter(a => actFilter === "all" || a.c === actFilter);
  $("#actList").innerHTML = items.length ? items.map(a => `
    <li>
      <button type="button" class="event-open" data-actitem="${ACTIVITE.indexOf(a)}">
        <span class="when">${actDate(a.d)}</span>
        <h3>${esc(a.t)}</h3>
        <div class="tags">${actTag(a)}</div>
        <p>${esc(a.x)}</p>
        <span class="mono">Ouvrir la fiche →</span>
      </button>
    </li>`).join("") : `<li class="empty">Aucune actualité pour l'instant.</li>`;
}

/* fiche détaillée d'une actualité */
function openActivite(index) {
  const a = ACTIVITE[index];
  if (!a) return;
  const paras = (a.f || a.x).split("\n").filter(Boolean).map(p => `<p class="event-description">${esc(p)}</p>`).join("");
  $("#actCatalog").hidden = true;
  $("#actProfile").hidden = false;
  $("#actProfile").innerHTML = `
    <div class="event-profile-head">
      <div>
        <span class="mono kicker">Fiche activité</span>
        <h3>${esc(a.t)}</h3>
        <div class="event-meta">
          <span><b>Date :</b> ${actDate(a.d)}</span>
          <span><b>Catégorie :</b> ${esc(ACT_KINDS[a.c] || a.c)}</span>
          ${a.v ? `<span><b>Version :</b> ${esc(a.v)}</span>` : ""}
        </div>
      </div>
      <button type="button" class="back-btn primary event-back" id="backToAct">← Retour aux actualités</button>
    </div>
    ${a.img ? `<img class="act-img" src="${esc(a.img)}" alt="${esc(a.t)}">` : ""}
    <section>
      <h4>Présentation</h4>
      ${paras}
    </section>
    ${a.pts && a.pts.length ? `<section><h4>Ce qui change</h4><ul class="act-pts">${a.pts.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>` : ""}
    ${galSection(a.imgs)}
    ${/^https?:\/\//.test(a.l || "") ? `<a class="btn primary act-link" href="${esc(a.l)}" target="_blank" rel="noopener">${esc(a.lt || "En savoir plus")} →</a>` : ""}`;
  $("#backToAct").addEventListener("click", closeActivite);
  window.scrollTo(0, 0);
}
function closeActivite() {
  $("#actProfile").hidden = true;
  $("#actCatalog").hidden = false;
}

$("#actf").addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (b) { actFilter = b.dataset.act; renderActivite(); }
});
$("#actList").addEventListener("click", e => {
  const b = e.target.closest("[data-actitem]");
  if (b) openActivite(Number(b.dataset.actitem));
});
/* quitter la page puis y revenir : on retrouve la liste */
window.addEventListener("hashchange", () => { if (location.hash !== "#activite") closeActivite(); });
renderActivite();

/* accueil : les 3 dernières activités, chacune ouvre sa fiche */
function renderHomeAct() {
  $("#homeAct").innerHTML = actSorted().slice(0, 3).map(a => `
    <button type="button" class="card home-act-card" data-home-act="${ACTIVITE.indexOf(a)}">
      <span class="mono">${actDate(a.d)}</span>
      <h3>${esc(a.t)}</h3>
      <div class="tags">${actTag(a)}</div>
      <p>${esc(a.x)}</p>
    </button>`).join("");
}
$("#homeAct").addEventListener("click", e => {
  const b = e.target.closest("[data-home-act]");
  if (!b) return;
  location.hash = "activite";
  openActivite(Number(b.dataset.homeAct));
});
renderHomeAct();
