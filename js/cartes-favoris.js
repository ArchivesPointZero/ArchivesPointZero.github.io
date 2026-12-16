// Favoris pour les cartes de la page Histoire
// À charger après favoris.js et histoire.js, et avant main.js.
// Un favori est repéré par "chapitre · saison · version" : renommer l'un des trois retire le favori.

FAV_KINDS.carte = "Cartes";

const carteKey = (c, s, m) => `${c.n} · ${s.btn || s.nom} · ${m.v}`;

function findCarte(key) {
  for (const [md, L] of [["br", CH], ["og", CH_OG]])
    for (let c = 0; c < L.length; c++)
      for (let s = 0; s < L[c].s.length; s++) {
        const maps = mapsOf(L[c].s[s]);
        for (let m = 0; m < maps.length; m++)
          if (maps[m].img && carteKey(L[c], L[c].s[s], maps[m]) === key) return { md, c, s, m };
      }
  return null;
}

// reconnaît les cartes parmi les favoris (nécessaire pour la page profil)
const favIndexSansCartes = favIndex;
favIndex = function (kind, key) {
  if (kind === "carte") return findCarte(key) ? 0 : -1;
  return favIndexSansCartes(kind, key);
};

// ouvre la bonne carte depuis la page profil
const openFavSansCartes = openFav;
openFav = function (kind, key) {
  if (kind !== "carte") return openFavSansCartes(kind, key);
  const p = findCarte(key);
  if (!p) return;
  openHistoire(p.md);
  curC = p.c; curS = p.s; curM = p.m;
  lastKey = mode + "-" + curC + "-" + curS; // empêche renderStory de revenir à la 1re version
  mapOpen = false;
  renderStory();
  location.hash = "histoire";
  window.scrollTo(0, 0);
};

// ajoute le bouton étoile sous la carte affichée
const renderStorySansFavoris = renderStory;
renderStory = function () {
  renderStorySansFavoris();
  const c = LISTE[curC], s = c.s[curS], m = mapsOf(s)[curM];
  const fig = $("#detail .season-figure");
  if (!fig || !m || !m.img) return;
  fig.insertAdjacentHTML("beforeend",
    `<div style="margin-top:10px;text-align:center">${favBtn("carte", carteKey(c, s, m))}</div>`);
};
