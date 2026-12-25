// Fiches détaillées (personnages et équipes) et leurs aides d'affichage

/* Paragraphes : pour origines et histoire, écrivez au choix
   - une liste, un paragraphe par élément :  histoire:["Premier paragraphe.","Deuxième paragraphe."]
   - ou un texte entre accents graves ` ` avec un retour à la ligne entre les paragraphes. */
/* Histoire : liste de blocs, dans l'ordre d'affichage
     "Du texte."                                    → un paragraphe
     {titre:"Un titre"}                             → un titre
     {img:"chemin.webp",legende:"Légende facultative"} → une image à droite, cliquable pour l'agrandir
   Une image se place avant le paragraphe à côté duquel elle doit apparaître. */
/* Bouton vers une fiche d'événement : à placer dans origines ou histoire, à l'endroit voulu.
     {evenement:"Out of Time"}                          → bouton « Voir l'événement »
     {evenement:"Out of Time",texte:"Revivre la finale"} → avec votre propre texte
   Le nom doit être celui de l'événement dans EVTS (n:"…"). */
const evBtn=b=>{
  const k=String(b.evenement).toLowerCase().trim(),i=EVTS.findIndex(x=>x.n.toLowerCase()===k);
  if(i<0){console.warn("Événement introuvable :",b.evenement);return""}
  return `<button type="button" class="evt-link" data-goto-event="${i}">${b.texte||"Voir l'événement"}</button>`;
};
const story=v=>{
  const l=Array.isArray(v)?v:String(v||"").split("\n");
  const out=l.map(b=>{
    if(b&&typeof b==="object"){
      if(b.evenement)return evBtn(b);
      if(b.titre)return `<h5 class="story-title">${b.titre}</h5>`;
      if(b.img)return `<figure class="story-fig"><button type="button" class="story-zoom" aria-label="Agrandir l'image${b.legende?" : "+b.legende:""}"><img src="${b.img}" alt="${b.alt||b.legende||""}" loading="lazy"></button>${b.legende?`<figcaption>${b.legende}</figcaption>`:""}</figure>`;
      return "";
    }
    const t=String(b).trim();return t?`<p>${t}</p>`:"";
  }).join("");
  return out||`<p>${blank}</p>`;
};
const paras=v=>{const out=(Array.isArray(v)?v:String(v||"").split("\n")).map(x=>x&&typeof x==="object"?(x.evenement?evBtn(x):""):(String(x).trim()?`<p>${String(x).trim()}</p>`:"")).join("");return out||`<p>${blank}</p>`};
/* Membres d'une équipe : dans TEAMS, écrivez membres:["Nom 1","Nom 2",...] (autant que vous voulez).
   - Si le nom correspond à un personnage de PERSOS, la carte reprend son image (img) et un bouton mène à sa fiche.
   - Sinon la carte s'affiche sans bouton. Pour forcer une image : membres:[{n:"Nom",img:"chemin.webp"}].
   - Un simple texte (membres:"A, B, C") reste accepté et s'affiche tel quel. */
const key=n=>String(n).toLowerCase().replace(/^(le |la |l'|les )/,"").trim();
function membersHtml(t,ti){
  if(!Array.isArray(t.membres))return `<p>${t.membres||blank}</p>`;
  return `<div class="members">${t.membres.map(m=>{
    m=typeof m==="string"?{n:m}:m;
    const i=PERSOS.findIndex(p=>key(p.n)===key(m.n)),p=PERSOS[i],img=m.img||(p&&p.img);
    const pic=img?`<img src="${img}" alt="">`:`<span class="member-letter" aria-hidden="true">${key(m.n).charAt(0).toUpperCase()}</span>`;
    return `<div class="member">${p?`<button type="button" class="member-img member-link" data-member="${i}" data-from="${ti}" aria-label="Voir la fiche de ${p.n}">${pic}<span class="member-cta" aria-hidden="true">Voir la fiche →</span></button>`:`<span class="member-img">${pic}</span>`}<b>${p?p.n:m.n}</b></div>`;
  }).join("")}</div>`;
}
/* Catalogues de la page Personnages : personnages, équipes, villes, tout */
const CATS={characters:"#characterCatalog",teams:"#teamCatalog",cities:"#cityCatalog",all:"#allCatalog"};
const TABS={characters:"#showCharacters",teams:"#showTeams",cities:"#showCities",all:"#showAll"};
let activeCatalog="all";   /* onglet affiché par défaut : Tout */
const CITIES=()=>typeof VILLES!=="undefined"?VILLES:[];
const norm=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function showCatalog(k){
  activeCatalog=k;
  for(const c in CATS){$(CATS[c]).hidden=c!==k;$(TABS[c]).setAttribute("aria-pressed",String(c===k))}
  $("#profilePage").hidden=true;
}
/* Où apparaît une ville : on cherche son nom dans le champ villes:[…] des saisons de tous les modes */
function cityPlaces(v){
  const k=key(v.n),out=[];
  Object.values(MODES).forEach(L=>L.forEach(c=>c.s.forEach(s=>{
    if((s.villes||[]).some(x=>key(typeof x==="string"?x:x.n)===k))out.push(`${c.n} · ${s.btn||s.nom}${s.btn&&s.nom&&s.btn!==s.nom?" : "+s.nom:""}`);
  })));
  return out;
}
/* Évolution d'une ville : une image par version (champ evolution de la ville, voir villes.js) */
function evolutionHtml(v){
  const l=v.evolution;if(!Array.isArray(l)||!l.length)return"";
  return `<section class="profile-field wide"><h4>Évolution de la ville</h4><div class="evo-grid">${l.map(e=>`<figure class="evo">${e.img?`<button type="button" class="story-zoom" aria-label="Agrandir l'image : version ${e.v}"><img src="${e.img}" alt="${v.n}, version ${e.v}" loading="lazy"></button>`:`<div class="evo-gone">Disparue</div>`}<figcaption>Version ${e.v}${e.disparue?" · disparue":""}${e.legende?" · "+e.legende:""}</figcaption></figure>`).join("")}</div></section>`;
}
/* Toutes les images d'une fiche, regroupées dans la galerie : image principale, histoire, origines, évolution (villes) et imgs.
   Une image utilisée deux fois n'apparaît qu'une fois. Rien à ajouter dans les données. */
function ficheImgs(item){
  const out=[],add=(img,legende)=>{
    if(!img)return;
    const x=out.find(o=>o.img===img);
    if(x){if(!x.legende&&legende)x.legende=legende;return}
    out.push({img,legende:legende||"",alt:legende||item.n});
  };
  add(item.img);
  [item.histoire,item.origines].forEach(l=>{if(Array.isArray(l))l.forEach(b=>{if(b&&typeof b==="object")add(b.img,b.legende)})});
  (Array.isArray(item.evolution)?item.evolution:[]).forEach(e=>add(e.img,"Version "+e.v+(e.disparue?" · disparue":"")+(e.legende?" · "+e.legende:"")));
  (item.imgs||[]).forEach(x=>typeof x==="string"?add(x):x&&add(x.img,x.legende));
  return out;
}
function openProfile(kind,index,from){
  const character=kind==="character",city=kind==="city";
  const item=character?PERSOS[index]:city?CITIES()[index]:TEAMS[index];
  if(!item)return;
  Object.values(CATS).forEach(sel=>$(sel).hidden=true);
  $("#profilePage").hidden=false;
  const fromTeam=from&&from.kind==="team",fromHist=from&&from.kind==="history";
  const places=city?cityPlaces(item):[];
  $("#profilePage").innerHTML=`
    <div class="profile-actions">
      <button type="button" class="back-btn primary" id="backToCatalog">${fromTeam?"← Retour à "+TEAMS[from.index].n:fromHist?"← Retour à l'histoire":"← Retour à la liste"}</button>
      <span class="mono">${character?"Fiche personnage":city?"Fiche ville":"Fiche équipe"}</span>
      ${city?"":favBtn(character?"personnage":"equipe",item.n)}
    </div>
    <div class="profile-sheet">
      <div class="profile-head">
        <div class="profile-image">${item.img?`<img src="${item.img}" alt="${item.n}">`:`EMPLACEMENT IMAGE<br>${character?"DU PERSONNAGE":city?"DE LA VILLE":"OU LOGO"}`}</div>
        <div><span class="mono kicker">${character?"Personnage":city?"Ville":"Équipe"}</span><h3>${item.n}</h3><p class="profile-placeholder">${item.resume||blank}</p></div>
      </div>
      <div class="profile-fields">
        ${character?`
          <section class="profile-field"><h4>Nom du personnage</h4><p>${blank}</p></section>
          <section class="profile-field"><h4>Faction / équipe</h4><p>${blank}</p></section>
          <section class="profile-field wide"><h4>Origines</h4>${paras(item.origines)}</section>
          <section class="profile-field wide story-body"><h4>Histoire</h4>${story(item.histoire)}</section>
          <section class="profile-field"><h4>Date d'apparition</h4><p>${blank}</p></section>
          <section class="profile-field"><h4>Date de disparition / mort</h4><p>${blank}</p></section>
        `:city?`
          <section class="profile-field"><h4>Nom de la ville</h4><p>${item.n}</p></section>
          <section class="profile-field"><h4>Présente dans</h4>${places.length?places.map(x=>`<p>${x}</p>`).join(""):`<p>${blank}</p>`}</section>
          <section class="profile-field wide story-body"><h4>Histoire</h4>${story(item.histoire)}</section>
          ${evolutionHtml(item)}
          <section class="profile-field"><h4>Date${[].concat(item.creation||[]).length>1?"s":""} d'apparition</h4>${paras(item.creation)}</section>
          <section class="profile-field"><h4>Date${[].concat(item.fin||[]).length>1?"s":""} de disparition</h4>${paras(item.fin)}</section>
        `:`
          <section class="profile-field"><h4>Nom de l'équipe</h4><p>${item.n}</p></section>
          <section class="profile-field"><h4>Faction / organisation</h4><p>${item.faction||blank}</p></section>
          <section class="profile-field wide"><h4>Membres</h4>${membersHtml(item,index)}</section>
          <section class="profile-field wide"><h4>Origines</h4>${paras(item.origines)}</section>
          <section class="profile-field wide story-body"><h4>Histoire</h4>${story(item.histoire)}</section>
          <section class="profile-field"><h4>Date de création / apparition</h4><p>${item.creation||blank}</p></section>
          <section class="profile-field"><h4>Date de disparition</h4><p>${item.fin||blank}</p></section>
        `}
        ${galSection(ficheImgs(item),"profile-field wide")}
      </div>
    </div>`;
  $("#backToCatalog").addEventListener("click",()=>{
    if(fromTeam){openProfile(from.kind,from.index);return}
    showCatalog(activeCatalog);
    if(fromHist){location.hash="histoire";window.scrollTo(0,0)}
  });
}
$("#profilePage").addEventListener("click",e=>{
  const b=e.target.closest("[data-member]");
  if(b){openProfile("character",Number(b.dataset.member),{kind:"team",index:Number(b.dataset.from)});window.scrollTo(0,0)}
});
$("#profilePage").addEventListener("click",e=>{
  const go=e.target.closest("[data-goto-event]");
  if(go){openEventProfile(+go.dataset.gotoEvent);location.hash="evenements";}
});
$("#profilePage").addEventListener("click",e=>{
  const z=e.target.closest(".story-zoom");if(!z)return;
  const img=z.querySelector("img");lbImg.src=img.currentSrc||img.src;lbImg.alt=img.alt||"";lb.hidden=false;document.body.style.overflow="hidden";
});
$("#chars").addEventListener("click",e=>{
  const b=e.target.closest("[data-person]");
  if(b)openProfile("character",Number(b.dataset.person));
});

/* cartes de la page Personnages */
const cardTeam=(t,i,label)=>`<button type="button" class="char selectable" data-team="${i}">${badge(t)}<h3>${t.n}</h3><span class="mono">${label||"Équipe Fortnite"}</span><p>Ouvrir la fiche →</p>${favMark("equipe",t.n)}</button>`;
const cardCity=(v,i,label)=>`<button type="button" class="char selectable" data-city="${i}">${badge(v)}<h3>${v.n}</h3><span class="mono">${label||"Ville Fortnite"}</span><p>Ouvrir la fiche →</p>${newTag(v)}</button>`;
const cardPerson=(p,i,label)=>`<button type="button" class="char selectable ${p.c}" data-person="${i}">${badge(p)}<h3>${p.n}</h3><span class="mono">${label||p.r}</span><p>Ouvrir la fiche →</p>${newTag(p)}${favMark("personnage",p.n)}</button>`;
const emptyMsg=t=>`<p class="empty">${t}</p>`;

function renderTeams(){
  const q=norm($("#teamq").value.trim());
  const l=TEAMS.map((t,i)=>[t,i]).filter(([t])=>norm(t.n).includes(q));
  $("#teams").innerHTML=l.length?l.map(([t,i])=>cardTeam(t,i)).join(""):emptyMsg("Aucune équipe ne correspond.");
  renderAll();   /* renderTeams est aussi appelée par favoris.js : on rafraîchit la zone « Tout » avec */
}
function renderCities(){
  const q=norm($("#cityq").value.trim());
  const l=CITIES().map((v,i)=>[v,i]).filter(([v])=>norm(v.n).includes(q));
  $("#cities").innerHTML=l.length?l.map(([v,i])=>cardCity(v,i)).join(""):emptyMsg("Aucune ville ne correspond.");
}
/* Tout : personnages, équipes et villes mélangés, sans catégorie, en ordre alphabétique */
function renderAll(){
  const q=norm($("#allq").value.trim());
  const items=[
    ...PERSOS.map((p,i)=>({n:p.n,html:cardPerson(p,i,"Personnage")})),
    ...TEAMS.map((t,i)=>({n:t.n,html:cardTeam(t,i,"Équipe")})),
    ...CITIES().map((v,i)=>({n:v.n,html:cardCity(v,i,"Ville")}))
  ].filter(x=>norm(x.n).includes(q)).sort((a,b)=>norm(a.n).localeCompare(norm(b.n),"fr"));
  $("#allGrid").innerHTML=items.length?items.map(x=>x.html).join(""):emptyMsg("Aucun résultat.");
}
renderTeams();renderCities();
$("#teamq").addEventListener("input",renderTeams);
$("#cityq").addEventListener("input",renderCities);
$("#allq").addEventListener("input",renderAll);
const openFrom=e=>{
  const t=e.target.closest("[data-team]"),c=e.target.closest("[data-city]"),p=e.target.closest("[data-person]");
  if(t)openProfile("team",Number(t.dataset.team));
  else if(c)openProfile("city",Number(c.dataset.city));
  else if(p)openProfile("character",Number(p.dataset.person));
};
$("#teams").addEventListener("click",openFrom);
$("#cities").addEventListener("click",openFrom);
$("#allGrid").addEventListener("click",openFrom);
Object.keys(TABS).forEach(k=>$(TABS[k]).addEventListener("click",()=>showCatalog(k)));
/* un clic sur « Personnages » dans le menu (ou sur un lien vers cette page) ouvre toujours l'onglet par défaut (Tout) */
document.addEventListener("click",e=>{if(e.target.closest('a[href="#univers"],a[href="#personnages"]'))showCatalog("all")});
/* L'adresse de la page est maintenant #univers. L'ancienne adresse #personnages (anciens liens, favoris.js…) reste acceptée et renvoie vers #univers. */
if(typeof VIEWS!=="undefined"){const i=VIEWS.indexOf("personnages");if(i>=0)VIEWS[i]="univers"}
const oldHash=e=>{if(location.hash==="#personnages"){if(e)e.stopImmediatePropagation();location.replace(location.pathname+location.search+"#univers")}};
oldHash();window.addEventListener("hashchange",oldHash,true);
