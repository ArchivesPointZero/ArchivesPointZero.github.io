// Favoris : personnages, équipes, événements et termes du glossaire (enregistrés sur le compte)
// Un favori est repéré par le NOM de la fiche : renommer une fiche dans les données retire donc son favori.

const FAV_KINDS = { personnage: "Personnages", equipe: "Équipes", evenement: "Événements", glossaire: "Glossaire" };
let favList = [];          // [{ kind, item_key, created_at }], les plus récents d'abord
let favSet = new Set();    // pour savoir vite si une fiche est en favori

const favId = (kind, key) => kind + "|" + key;
const isFav = (kind, key) => favSet.has(favId(kind, key));
function setFavs(list) { favList = list; favSet = new Set(list.map(f => favId(f.kind, f.item_key))); }

const favLabel = on => on ? "★ Dans mes favoris" : "☆ Ajouter aux favoris";
/* bouton étoile, à mettre sur une fiche */
const favBtn = (kind, key) =>
  `<button type="button" class="fav-btn" data-fav-kind="${kind}" data-fav-key="${esc(key)}" aria-pressed="${isFav(kind, key)}">${favLabel(isFav(kind, key))}</button>`;
/* petite étoile sur une carte de liste */
const favMark = (kind, key) => isFav(kind, key) ? `<span class="fav-mark" title="Dans vos favoris" aria-label="Favori">★</span>` : "";

/* la fiche existe-t-elle encore dans les données ? */
function favIndex(kind, key) {
  if (kind === "personnage") return PERSOS.findIndex(p => p.n === key);
  if (kind === "equipe") return TEAMS.findIndex(t => t.n === key);
  if (kind === "evenement") return EVTS.findIndex(e => e.n === key);
  if (kind === "glossaire") return GLOSS.findIndex(g => g.k === key);
  return -1;
}

async function loadFavorites() {
  if (!sb || !currentUser) { setFavs([]); return; }
  const { data, error } = await sb.from("favorites").select("kind,item_key,created_at").order("created_at", { ascending: false }).limit(500);
  setFavs(error ? [] : data);
}

/* met à jour les boutons et redessine les listes (pour les étoiles des cartes) */
function refreshFavUI() {
  document.querySelectorAll(".fav-btn").forEach(b => {
    const on = isFav(b.dataset.favKind, b.dataset.favKey);
    b.setAttribute("aria-pressed", on); b.textContent = favLabel(on);
  });
  if (typeof renderChars === "function") renderChars();
  if (typeof renderTeams === "function") renderTeams();
  if (typeof renderEventCatalog === "function") renderEventCatalog();
  if (typeof renderGl === "function") renderGl();
}

async function toggleFav(kind, key) {
  if (typeof sb === "undefined" || !sb) { toast("Les favoris ne sont pas disponibles hors ligne."); return; }
  if (!currentUser) { toast("Connectez-vous pour utiliser les favoris."); openAuth(); return; }
  const on = isFav(kind, key);
  setFavs(on ? favList.filter(f => !(f.kind === kind && f.item_key === key))
             : [{ kind, item_key: key, created_at: new Date().toISOString() }, ...favList]);
  refreshFavUI();
  const { error } = on
    ? await sb.from("favorites").delete().match({ user_id: currentUser.id, kind, item_key: key })
    : await sb.from("favorites").insert({ kind, item_key: key });
  if (error) { await loadFavorites(); refreshFavUI(); toast("Impossible de modifier le favori : " + error.message); }
}

function toast(text) {
  let el = $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.textContent = text; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 3500);
}

/* liste des favoris pour la page "Mon profil" */
function favSection() {
  const blocks = Object.entries(FAV_KINDS).map(([kind, label]) => {
    const items = favList.filter(f => f.kind === kind && favIndex(kind, f.item_key) >= 0);
    return items.length ? `<h4 class="fav-kind">${label}</h4><div class="fav-chips">${items.map(f =>
      `<button type="button" class="fav-chip" data-open-kind="${kind}" data-open-key="${esc(f.item_key)}">★ ${esc(f.item_key)}</button>`).join("")}</div>` : "";
  }).join("");
  return blocks || `<p class="quiz-hint">Aucun favori pour l'instant. Cliquez sur « ☆ Ajouter aux favoris » sur une fiche (personnage, équipe, événement ou terme du glossaire).</p>`;
}

/* ouvre la fiche d'un favori depuis la page profil */
function openFav(kind, key) {
  const i = favIndex(kind, key);
  if (i < 0) return;
  if (kind === "personnage") { $("#showCharacters").click(); openProfile("character", i); location.hash = "personnages"; }
  if (kind === "equipe") { $("#showTeams").click(); openProfile("team", i); location.hash = "personnages"; }
  if (kind === "evenement") { openEventProfile(i); location.hash = "evenements"; }
  if (kind === "glossaire") { openGlossaryProfile(i); location.hash = "glossaires"; }
  window.scrollTo(0, 0);
}

document.addEventListener("click", e => {
  const b = e.target.closest(".fav-btn");
  if (b) { toggleFav(b.dataset.favKind, b.dataset.favKey); return; }
  const o = e.target.closest("[data-open-kind]");
  if (o) openFav(o.dataset.openKind, o.dataset.openKey);
});
