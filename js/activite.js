// Page Activité : mises à jour Fortnite et activité du site, du plus récent au plus ancien

const ACT_KINDS = { maj: "Mises à jour Fortnite", site: "Activité du site" };
let actFilter = "all";

const actDate = d => new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

function renderActivite() {
  const chips = [["all", "Tout"], ...Object.entries(ACT_KINDS)];
  $("#actf").innerHTML = chips.map(([k, label]) =>
    `<button type="button" data-act="${k}" aria-pressed="${actFilter === k}">${label}</button>`).join("");

  const items = ACTIVITE.filter(a => actFilter === "all" || a.c === actFilter)
    .sort((a, b) => b.d.localeCompare(a.d));
  $("#actList").innerHTML = items.length ? items.map(a => `
    <li>
      <span class="when">${actDate(a.d)}</span>
      <h3>${esc(a.t)}</h3>
      <div class="tags">
        <span class="tag ${a.c === "maj" ? "gold" : ""}">${esc(ACT_KINDS[a.c] || a.c)}</span>
        ${a.v ? `<span class="tag">${esc(a.v)}</span>` : ""}
      </div>
      <p>${esc(a.x)}</p>
      ${/^https?:\/\//.test(a.l || "") ? `<a class="act-link" href="${esc(a.l)}" target="_blank" rel="noopener">En savoir plus →</a>` : ""}
    </li>`).join("") : `<li class="empty">Aucune actualité pour l'instant.</li>`;
}

$("#actf").addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (b) { actFilter = b.dataset.act; renderActivite(); }
});
renderActivite();
