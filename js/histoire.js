// Page Histoire : chapitres, saisons, cartes et visionneuse d'image

/* histoire */
/* Une saison accepte : nom, th, d, t, e.
   Cartes : maps:[{v:"Nom de la version",img:"chemin/image.webp"}, ...]  (une entrée par version, dans l'ordre de l'évolution).
   Une version dont img est vide affiche un emplacement « à ajouter ». L'ancienne forme img:"..." reste acceptée. */
/* Badge « News » : new:true = reste tant que tu ne l'enlèves pas ; new:"2026-12-17" = disparaît seul après NEW_DAYS jours */
const NEW_DAYS=14;
const isNew=x=>{if(!x||!x.new)return false;if(x.new===true)return true;const t=new Date(x.new).getTime();return !isNaN(t)&&(Date.now()-t)/864e5<NEW_DAYS};
const newTag=x=>isNew(x)?`<span class="new-tag">News</span>`:"";
const seasonNew=s=>isNew(s)||mapsOf(s).some(isNew);
let curM=0,lastKey="",mapOpen=false;
/* Modes de la page Histoire, chacun avec son fichier de données dans js/data/ */
const MODES={br:CH,og:CH_OG,reload:CH_RELOAD,blitz:CH_BLITZ,autres:CH_AUTRES,frenesie:CH_FRENESIE,sauvez:CH_SAUVEZ,lego:CH_LEGO,festival:CH_FESTIVAL,rocket:CH_ROCKET};
let LISTE=CH,mode="br";
/* Rocket Racing uniquement : après la saison, on choisit la MAP (une carte par circuit), puis on arrive sur la fiche de cette map.
   Une saison porte maps:[{v:"Nom de la map", img:"...", t:"Description", type:"Racing"}, ...].
   L'ancienne forme racing:{maps:[...]} / speedrun:{maps:[...]} reste lue : les maps sont mises bout à bout avec leur type. */
let rrChoose=false;
const typeLabel=()=>"";
/* Lien saison → fiche événement : trouvé automatiquement par le nom de l'événement dans s.e.
   Pour forcer ou corriger, ajoutez ev:"Nom exact de l'événement" à la saison. */
const evIdx=s=>{const k=s.ev||s.e||"";return EVTS.findIndex(x=>k.includes(x.n))};
const mapsOf=s=>{
  if(mode==="rocket"&&!s.maps&&(s.racing||s.speedrun)){
    const tag=(o,t)=>((o||{}).maps||[]).map(x=>({type:t,...x}));
    return [...tag(s.racing,"Racing"),...tag(s.speedrun,"Speed Run")];
  }
  return s.maps||(s.img?[{v:s.imgCap||"Carte",img:s.img,alt:s.imgAlt}]:[]);
};
/* Tous les modes : liste des saisons en cover art, puis une page par saison */
let brPage=false;
/* Cover d'une saison : le champ cover s'il existe, sinon Images/Cover/<mode>/S1.webp, S2.webp…
   (avec un sous-dossier C1, C2… si le mode a plusieurs chapitres) */
const COVER_DIRS={og:"OG",reload:"Reload",blitz:"Blitz",autres:"Autres",frenesie:"Frenesie",sauvez:"SauvezLeMonde",lego:"LegoOdyssee",festival:"Festival",rocket:"RocketRacing"};
const coverOf=(s,ci,si)=>s.cover||(COVER_DIRS[mode]?`Images/Cover/${COVER_DIRS[mode]}/${LISTE.length>1?"C"+(ci+1)+"/":""}S${si+1}.webp`:"");
$("#modeContent .story").insertAdjacentHTML("beforebegin",`<div id="brGallery" hidden></div><div id="rrChoice" hidden></div><button type="button" class="btn br-back" id="brBack" hidden>← Retour aux saisons</button>`);
/* Villes d'une saison : saison.villes:["Nom 1","Nom 2"] → images cliquables (comme les membres d'une équipe) qui ouvrent la fiche dans Personnages > Villes.
   Une ville sans fiche dans VILLES s'affiche sans bouton. Forme complète :
     villes:[ "Nom simple", {n:"Nom", v:"44.10", evenement:true, img:"chemin.webp"} ]
   - v : version de la carte (le même texte que v:"…" dans maps) à laquelle la ville a été ajoutée.
         Elle n'apparaît que quand on regarde cette version de la carte ou une version plus récente, avec l'étiquette « Ajouté à la version … ».
   - evenement:true : ajoute l'étiquette « Événementielle ».
   - img : image à forcer (sinon on prend celle de la fiche de la ville, voir ci-dessous).
   Image qui évolue : dans la fiche de la ville (js/data/villes.js), evolution:[{v:"44.00",img:"…"},{v:"44.20",img:"…"},{v:"44.40",disparue:true}].
   La saison affiche l'image de la dernière entrée dont la version est atteinte par la version de carte regardée (toutes saisons confondues).
   L'étiquette « Changement à la version … » indique la version de cette dernière entrée,
   seulement dans la saison qui contient cette version. Les saisons suivantes gardent l'image, sans l'étiquette,
   sauf si l'entrée porte garder:true.
   Une entrée disparue:true fait disparaître la ville à partir de cette version ; une entrée suivante avec une image la fait revenir.
   Sur la version juste avant la disparition, l'étiquette « Disparaît à la version … » s'affiche automatiquement.
   Dans la saison, fin:"5.30" fait la même chose, pour cette saison seulement. */
const vkey=n=>String(n).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/^(le |la |l'|les )/,"").trim();
/* toutes les versions de carte du mode, dans l'ordre : sert à savoir si une version est avant ou après une autre */
const versionList=()=>[...new Set(LISTE.flatMap(c=>c.s.flatMap(s=>mapsOf(s).map(m=>String(m.v).trim()))))];
function cityLook(f,vs,g){   /* image et présence d'une ville à la position g de la liste des versions */
  let img=f.img,gone=false,ch="",bye="",keep=false;
  (f.evolution||[]).map(e=>({e,p:vs.indexOf(String(e.v).trim())})).filter(x=>{if(x.p<0)console.warn("Version introuvable dans l'évolution de",f.n,":",x.e.v);return x.p>=0}).sort((a,b)=>a.p-b.p).forEach(({e,p})=>{
    if(p>g){if(p===g+1&&e.disparue&&!gone)bye=String(e.v).trim();return}   /* disparaît à la version suivante */
    gone=!!e.disparue;if(!gone&&e.img){img=e.img;ch=String(e.v).trim();keep=!!e.garder}
  });
  return {img,gone,ch,bye,keep};
}
function villesHtml(s,maps,cur){
  const l=s.villes;if(!Array.isArray(l)||!l.length)return"";
  const V=typeof VILLES!=="undefined"?VILLES:[];
  const vs=versionList(),g=vs.indexOf(String(maps[cur]&&maps[cur].v).trim());
  const rows=l.map(v=>typeof v==="string"?{n:v}:v).filter(v=>{
    if(!v.v)return true;
    const at=maps.findIndex(m=>String(m.v).trim()===String(v.v).trim());
    if(at<0){console.warn("Version introuvable pour la ville",v.n,":",v.v);return true}
    return cur>=at;
  }).map(v=>{
    const i=V.findIndex(x=>vkey(x.n)===vkey(v.n)),f=V[i],look=f&&g>=0?cityLook(f,vs,g):{img:f&&f.img,gone:false,ch:"",bye:""};
    const end=v.fin?vs.indexOf(String(v.fin).trim()):-1;
    if(v.fin&&end<0)console.warn("Version introuvable pour la ville",v.n,":",v.fin);
    const gone=look.gone||(end>=0&&g>=end),bye=look.bye||(end>=0&&end===g+1?String(v.fin).trim():"");
    const ch=look.keep||maps.some(m=>String(m.v).trim()===look.ch)?look.ch:"";   /* changement d'une saison passée : image gardée, étiquette retirée */
    return {v,i,f,img:v.img||look.img,gone,ch,bye};
  }).filter(r=>!r.gone);
  if(!rows.length)return"";
  return `<section class="br-villes"><h5 class="br-story-head">Villes</h5><div class="members city-members">${rows.map(({v,i,f,img,ch,bye})=>{
    const pic=`<span class="member-letter" aria-hidden="true">${vkey(v.n).charAt(0).toUpperCase()}</span>${img?`<img src="${img}" alt="" loading="lazy">`:""}`;
    const tags=(v.evenement?`<span class="city-tag event">Événementielle</span>`:"")+(v.v?`<span class="city-tag">Ajouté à la version ${v.v}</span>`:"")+(ch&&ch!==String(v.v||"").trim()?`<span class="city-tag change">Changement à la version ${ch}</span>`:"")+(bye?`<span class="city-tag gone">Disparaît à la version ${bye}</span>`:"");
    return `<div class="member">${f?`<button type="button" class="member-img member-link" data-ville="${i}" aria-label="Voir la fiche de ${f.n}">${pic}<span class="member-cta" aria-hidden="true">Voir la fiche →</span></button>`:`<span class="member-img">${pic}</span>`}<b>${f?f.n:v.n}</b>${tags?`<span class="city-tags">${tags}</span>`:""}</div>`;
  }).join("")}</div></section>`;
}
function renderBR(){
  if(!brPage){
    $("#detail").innerHTML="";
    $("#brGallery").innerHTML=LISTE.map((c,ci)=>`<section class="br-chap" data-chap="${ci}">
      <div class="br-chap-head"><h3>${c.n}</h3><span class="mono">${c.dates}</span></div>
      <div class="br-grid">${c.s.map((s,si)=>`<button type="button" class="br-card" data-c="${ci}" data-s="${si}">
        <span class="br-cover">${seasonNew(s)?`<span class="new-tag">News</span>`:""}${coverOf(s,ci,si)?`<img src="${coverOf(s,ci,si)}" alt="" loading="lazy">`:""}<span class="br-empty">Cover à ajouter</span></span>
        <b>${s.btn||s.nom}</b><span>${s.nom}</span></button>`).join("")}</div>
    </section>`).join("");
    return;
  }
  const c=LISTE[curC],s=c.s[curS],maps=mapsOf(s),key=mode+"-"+curC+"-"+curS;
  if(key!==lastKey){curM=0;lastKey=key;mapOpen=false}
  if(curM>=maps.length)curM=0;
  const m=maps[curM];
  const fig=m?`<figure class="season-figure">${m.img?`<img src="${m.img}" alt="${m.alt||("Carte : "+s.nom+", "+m.v)}" decoding="async">`:`<div class="map-empty"><b>Image à ajouter</b><span>Version « ${m.v} »</span></div>`}${maps.length>1&&mode!=="rocket"?`<div class="map-pick"><button type="button" class="map-btn" id="mapBtn" aria-haspopup="listbox" aria-expanded="${mapOpen}"><span>Version : <b>${m.v}</b> ${newTag(m)}</span><i aria-hidden="true">▾</i></button>${mapOpen?`<ul class="map-menu" role="listbox" aria-label="Versions de la carte">${maps.map((x,i)=>`<li><button type="button" role="option" data-map="${i}" aria-selected="${i===curM}">${x.v} ${newTag(x)}</button></li>`).join("")}</ul>`:""}</div>`:""}</figure>`:"";
  $("#detail").innerHTML=`<span class="mono kicker">${c.n} · ${s.btn||s.nom}${typeLabel()}</span><h4>${mode==="rocket"&&m?m.v:s.nom}</h4>
  <div class="br-top${fig?"":" no-map"}">${fig}<dl class="br-info">
    <div><dt>Saison</dt><dd>${s.nom}</dd></div>
    ${mode==="rocket"&&m&&m.type?`<div><dt>Mode</dt><dd>${m.type}</dd></div>`:""}
    <div><dt>Thème</dt><dd>${s.th||"À remplir"}</dd></div>
    <div><dt>Carte</dt><dd>${s.carte||"À remplir"}</dd></div>
    ${m?`<div><dt>${mode==="rocket"?"Map":"Version"}</dt><dd>${m.v} ${newTag(m)}</dd></div>`:""}
    <div><dt>Dates</dt><dd>${s.d}</dd></div>
  </dl></div>
  ${villesHtml(s,maps,curM)}
  <section class="br-story story-body"><h5 class="br-story-head">Histoire</h5>${story((mode==="rocket"&&m&&m.t)||s.histoire||s.t)}
  ${s.e?`<div class="evt"><b>Événement</b>${s.e}${evIdx(s)>=0?`<button type="button" class="evt-link" data-goto-event="${evIdx(s)}">Voir la fiche de l'événement →</button>`:""}</div>`:""}</section>
  <div class="pn"><button id="prev" ${curS===0&&curC===0?"disabled":""}>← Saison précédente</button><button id="next" ${curS===c.s.length-1&&curC===LISTE.length-1?"disabled":""}>Saison suivante →</button></div>`;
}
/* Rocket Racing : écran « Racing ou Speed Run » entre la saison et les maps */
function renderRRChoice(){
  const c=LISTE[curC],s=c.s[curS],maps=mapsOf(s);
  $("#rrChoice").innerHTML=`<span class="mono kicker">${c.n} · ${s.btn||s.nom}</span>
    <h2 class="title">Choisissez une map</h2>
    <p class="lead">Sélectionnez une map de ${s.nom} pour ouvrir sa fiche.</p>
    <div class="br-grid">${maps.length?maps.map((m,i)=>`<button type="button" class="br-card" data-rrmap="${i}">
      <span class="br-cover">${newTag(m)}${m.img?`<img src="${m.img}" alt="" loading="lazy">`:""}<span class="br-empty">Image à ajouter</span></span>
      <b>${m.v}</b><span>${m.type||s.nom}</span></button>`).join(""):`<p class="empty">Aucune map pour cette saison pour l'instant.</p>`}</div>`;
}
$("#rrChoice").addEventListener("error",e=>{if(e.target instanceof HTMLImageElement)e.target.remove()},true);
$("#rrChoice").addEventListener("click",e=>{
  const b=e.target.closest("[data-rrmap]");if(!b)return;
  lastKey=mode+"-"+curC+"-"+curS;curM=+b.dataset.rrmap;mapOpen=false;   /* on garde la map choisie */
  rrChoose=false;brPage=true;renderStory();window.scrollTo(0,0);
});
function scrollToChap(i){
  setTimeout(()=>{const el=$(`#brGallery [data-chap="${i}"]`);if(el)window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-$("header.top").offsetHeight-12)},60);
}
$("#brGallery").addEventListener("click",e=>{
  const b=e.target.closest(".br-card");if(!b)return;
  curC=+b.dataset.c;curS=+b.dataset.s;lastKey="";
  if(mode==="rocket"){rrChoose=true;brPage=false}else brPage=true;
  renderStory();window.scrollTo(0,0);
});
/* cover introuvable : on laisse voir l'emplacement « à ajouter » */
$("#brGallery").addEventListener("error",e=>{if(e.target instanceof HTMLImageElement)e.target.remove()},true);
$("#brBack").addEventListener("click",()=>{
  if(mode==="rocket"&&brPage){brPage=false;rrChoose=true;renderStory();window.scrollTo(0,0);return}  /* fiche → choix de la map */
  rrChoose=false;brPage=false;renderStory();scrollToChap(curC);                                                   /* choix de la map / liste → liste des saisons */
});
$("#detail").addEventListener("click",e=>{
  const z=e.target.closest(".story-zoom");if(!z)return;
  const img=z.querySelector("img");lbImg.src=img.currentSrc||img.src;lbImg.alt=img.alt||"";lb.hidden=false;document.body.style.overflow="hidden";
});
function renderStory(){
  const br=true; // tous les modes utilisent les cover art
  $("#modeContent").classList.toggle("is-br",br);
  const rrPick=mode==="rocket"&&rrChoose&&!brPage;
  $("#brGallery").hidden=!br||brPage||rrPick;
  $("#rrChoice").hidden=!rrPick;
  if(rrPick)renderRRChoice();
  $("#brBack").hidden=!br||(!brPage&&!rrPick);
  $("#brBack").textContent=mode==="rocket"&&brPage?"← Retour aux maps":"← Retour aux saisons";
  $("#detail").classList.toggle("br-detail",br);
  $("#detail").hidden=br&&!brPage;
  if(br){renderBR();return}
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
  const im=e.target;if(im instanceof HTMLImageElement&&im.closest(".member-img")){im.remove();return}   /* image de ville introuvable : la lettre reste */
  if(!(im instanceof HTMLImageElement)||!im.closest(".season-figure"))return;
  const d=document.createElement("div");d.className="map-empty";d.innerHTML="<b>Image à ajouter</b><span></span>";
  d.querySelector("span").textContent=im.getAttribute("src");im.replaceWith(d);
},true);
$("#detail").addEventListener("click",e=>{
  const vb=e.target.closest("[data-ville]");if(vb){openProfile("city",+vb.dataset.ville,{kind:"history"});location.hash="univers";window.scrollTo(0,0);return}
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
  brPage=false;
  rrChoose=false;
  if(m!==mode){mode=m;LISTE=MODES[m];curC=m==="br"?CH.length-1:0;curS=0}
  $("#modeChoice").hidden=true;$("#modeContent").hidden=false;
  renderStory();
}
function showModeChoice(){$("#modeContent").hidden=true;$("#modeChoice").hidden=false}
$("#modeChoice").addEventListener("click",e=>{const b=e.target.closest("[data-mode]");if(b)openHistoire(b.dataset.mode)});
$("#modeBack").addEventListener("click",showModeChoice);
document.addEventListener("click",e=>{if(e.target.closest('a[href="#histoire"]'))showModeChoice()});
/* Images des boutons de mode (page Histoire). Si une image est absente, le bouton garde son style de base. */
const MODE_IMGS={
  br:"Images/Modes/Battle_Royale.jpg",
  og:"Images/Modes/OG.jpg",
  reload:"Images/Modes/Reload.jpg",
  blitz:"Images/Modes/Blitz.jpg",
  frenesie:"Images/Modes/Ballistic.jpg",
  sauvez:"Images/Modes/SauvezMonde.jpg",
  lego:"Images/Modes/LEGO_Odyssey.jpg",
  festival:"Images/Modes/Festival.jpg",
  rocket:"Images/Modes/Rocket_Racing.jpg",
  autres:"Images/Modes/Autres.jpeg"
};
document.querySelectorAll(".mode-card").forEach(b=>{
  const src=MODE_IMGS[b.dataset.mode];if(!src)return;
  const im=new Image();
  im.onload=()=>{b.style.setProperty("--mode-img",`url("${im.src}")`);b.classList.add("has-img")};
  im.src=src;
});
