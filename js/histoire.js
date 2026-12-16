// Page Histoire : chapitres, saisons, cartes et visionneuse d'image

/* histoire */
/* Une saison accepte : nom, th, d, t, e.
   Cartes : maps:[{v:"Nom de la version",img:"chemin/image.webp"}, ...]  (une entrée par version, dans l'ordre de l'évolution).
   Une version dont img est vide affiche un emplacement « à ajouter ». L'ancienne forme img:"..." reste acceptée. */
let curM=0,lastKey="",mapOpen=false;
/* Modes de la page Histoire, chacun avec son fichier de données dans js/data/ */
const MODES={br:CH,og:CH_OG,reload:CH_RELOAD,blitz:CH_BLITZ,autres:CH_AUTRES};
let LISTE=CH,mode="br";
/* Lien saison → fiche événement : trouvé automatiquement par le nom de l'événement dans s.e.
   Pour forcer ou corriger, ajoutez ev:"Nom exact de l'événement" à la saison. */
const evIdx=s=>{const k=s.ev||s.e||"";return EVTS.findIndex(x=>k.includes(x.n))};
const mapsOf=s=>s.maps||(s.img?[{v:s.imgCap||"Carte",img:s.img,alt:s.imgAlt}]:[]);
function renderStory(){
  const c=LISTE[curC];
  $("#chaps").innerHTML=LISTE.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===curC}"><b>${x.n}</b><span>${x.dates}</span></button>`).join("");
  $("#chead").innerHTML=`<h3>${c.n}</h3><p class="mono d">${c.dates}</p><p class="lead">${c.res}</p>`;
  $("#seasons").innerHTML=c.s.map((s,i)=>`<button data-i="${i}" aria-pressed="${i===curS}">${s.btn||s.nom}</button>`).join("");
  const s=c.s[curS];
  const maps=mapsOf(s),key=mode+"-"+curC+"-"+curS;
  if(key!==lastKey){curM=0;lastKey=key;mapOpen=false}
  if(curM>=maps.length)curM=0;
  const m=maps[curM];
  const fig=m?`<figure class="season-figure">${m.img?`<img src="${m.img}" alt="${m.alt||("Carte : "+s.nom+", "+m.v)}" decoding="async">`:`<div class="map-empty"><b>Image à ajouter</b><span>Version « ${m.v} »</span></div>`}<figcaption>${c.n} · ${s.btn||s.nom}</figcaption>${maps.length>1?`<div class="map-pick"><button type="button" class="map-btn" id="mapBtn" aria-haspopup="listbox" aria-expanded="${mapOpen}"><span>Version : <b>${m.v}</b></span><i aria-hidden="true">▾</i></button>${mapOpen?`<ul class="map-menu" role="listbox" aria-label="Versions de la carte">${maps.map((x,i)=>`<li><button type="button" role="option" data-map="${i}" aria-selected="${i===curM}">${x.v}</button></li>`).join("")}</ul>`:""}</div>`:""}</figure>`:"";
  $("#detail").innerHTML=`<h4>${s.nom}</h4><div class="season-body${fig?"":" no-img"}"><div class="season-text"><div class="tags"><span class="tag gold">${s.d}</span><span class="tag">${s.th}</span></div><p>${s.t}</p>${s.e?`<div class="evt"><b>Événement</b>${s.e}${evIdx(s)>=0?`<button type="button" class="evt-link" data-goto-event="${evIdx(s)}">Voir la fiche de l'événement →</button>`:""}</div>`:""}</div>${fig}</div>
  <div class="pn"><button id="prev" ${curS===0&&curC===0?"disabled":""}>← Précédent</button><button id="next" ${curS===c.s.length-1&&curC===LISTE.length-1?"disabled":""}>Suivant →</button></div>`;
}
$("#chaps").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;curC=+b.dataset.i;curS=0;renderStory()});
$("#seasons").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;curS=+b.dataset.i;renderStory()});
/* image introuvable : on affiche l'emplacement « à ajouter » */
$("#detail").addEventListener("error",e=>{
  const im=e.target;if(!(im instanceof HTMLImageElement)||!im.closest(".season-figure"))return;
  const d=document.createElement("div");d.className="map-empty";d.innerHTML="<b>Image à ajouter</b><span></span>";
  d.querySelector("span").textContent=im.getAttribute("src");im.replaceWith(d);
},true);
$("#detail").addEventListener("click",e=>{
  const go=e.target.closest("[data-goto-event]");if(go){openEventProfile(+go.dataset.gotoEvent);location.hash="evenements";return}
  const mb=e.target.closest("[data-map]");if(mb){curM=+mb.dataset.map;mapOpen=false;renderStory();$("#mapBtn")?.focus();return}
  if(e.target.closest("#mapBtn")){mapOpen=!mapOpen;renderStory();$("#mapBtn")?.focus();return}
  if(e.target.id==="next"){if(curS<LISTE[curC].s.length-1)curS++;else if(curC<LISTE.length-1){curC++;curS=0}renderStory()}
  if(e.target.id==="prev"){if(curS>0)curS--;else if(curC>0){curC--;curS=LISTE[curC].s.length-1}renderStory()}
});

/* image de saison en grand écran */
const lb=$("#lightbox"),lbImg=$("#lightboxImg");
function closeLightbox(){lb.hidden=true;lbImg.removeAttribute("src");document.body.style.overflow=""}
if(lb&&lbImg){
  $("#detail").addEventListener("click",e=>{
    const img=e.target.closest(".season-figure img");
    if(!img)return;
    lbImg.src=img.currentSrc||img.src;
    lbImg.alt=img.alt||"";
    lb.hidden=false;
    document.body.style.overflow="hidden";
  });
  lb.addEventListener("click",e=>{if(e.target===lb)closeLightbox()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!lb.hidden)closeLightbox()});
  document.addEventListener("click",e=>{if(mapOpen&&!e.target.closest(".map-pick")){mapOpen=false;renderStory()}});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mapOpen){mapOpen=false;renderStory();$("#mapBtn")?.focus()}});
}

/* choix Battle Royale / OG */
function openHistoire(m){
  if(m!==mode){mode=m;LISTE=MODES[m];curC=m==="br"?CH.length-1:0;curS=0}
  $("#modeChoice").hidden=true;$("#modeContent").hidden=false;
  renderStory();
}
function showModeChoice(){$("#modeContent").hidden=true;$("#modeChoice").hidden=false}
$("#modeChoice").addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(b)openHistoire(b.dataset.mode)});
$("#modeBack").addEventListener("click",showModeChoice);
document.addEventListener("click",e=>{if(e.target.closest('a[href="#histoire"]'))showModeChoice()});
