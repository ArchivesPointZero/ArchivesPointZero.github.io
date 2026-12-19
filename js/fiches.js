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
let activeCatalog="characters";
function openProfile(kind,index,from){
  const character=kind==="character";
  const item=character?PERSOS[index]:TEAMS[index];
  if(!item)return;
  $("#characterCatalog").hidden=true;
  $("#teamCatalog").hidden=true;
  $("#profilePage").hidden=false;
  $("#profilePage").innerHTML=`
    <div class="profile-actions">
      <button type="button" class="back-btn primary" id="backToCatalog">${from?"← Retour à "+TEAMS[from.index].n:"← Retour à la liste"}</button>
      <span class="mono">${character?"Fiche personnage":"Fiche équipe"}</span>
      ${favBtn(character?"personnage":"equipe",item.n)}
    </div>
    <div class="profile-sheet">
      <div class="profile-head">
        <div class="profile-image">${item.img?`<img src="${item.img}" alt="${item.n}">`:`EMPLACEMENT IMAGE<br>${character?"DU PERSONNAGE":"OU LOGO"}`}</div>
        <div><span class="mono kicker">${character?"Personnage":"Équipe"}</span><h3>${item.n}</h3><p class="profile-placeholder">${item.resume||blank}</p></div>
      </div>
      <div class="profile-fields">
        ${character?`
          <section class="profile-field"><h4>Nom du personnage</h4><p>${blank}</p></section>
          <section class="profile-field"><h4>Faction / équipe</h4><p>${blank}</p></section>
          <section class="profile-field wide"><h4>Origines</h4>${paras(item.origines)}</section>
          <section class="profile-field wide story-body"><h4>Histoire</h4>${story(item.histoire)}</section>
          <section class="profile-field"><h4>Date d'apparition</h4><p>${blank}</p></section>
          <section class="profile-field"><h4>Date de disparition / mort</h4><p>${blank}</p></section>
        `:`
          <section class="profile-field"><h4>Nom de l'équipe</h4><p>${item.n}</p></section>
          <section class="profile-field"><h4>Faction / organisation</h4><p>${item.faction||blank}</p></section>
          <section class="profile-field wide"><h4>Membres</h4>${membersHtml(item,index)}</section>
          <section class="profile-field wide"><h4>Origines</h4>${paras(item.origines)}</section>
          <section class="profile-field wide story-body"><h4>Histoire</h4>${story(item.histoire)}</section>
          <section class="profile-field"><h4>Date de création / apparition</h4><p>${item.creation||blank}</p></section>
          <section class="profile-field"><h4>Date de disparition</h4><p>${item.fin||blank}</p></section>
        `}
        ${galSection(item.imgs,"profile-field wide")}
      </div>
    </div>`;
  $("#backToCatalog").addEventListener("click",()=>{
    if(from){openProfile(from.kind,from.index);return}
    $("#profilePage").hidden=true;
    if(activeCatalog==="characters")$("#characterCatalog").hidden=false;
    else $("#teamCatalog").hidden=false;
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
function renderTeams(){
  $("#teams").innerHTML=TEAMS.map((t,i)=>`<button type="button" class="char selectable" data-team="${i}">${badge(t)}<h3>${t.n}</h3><span class="mono">Équipe Fortnite</span><p>Ouvrir la fiche →</p>${favMark("equipe",t.n)}</button>`).join("");
}
renderTeams();
$("#teams").addEventListener("click",e=>{
  const b=e.target.closest("[data-team]");
  if(b)openProfile("team",Number(b.dataset.team));
});
$("#showCharacters").addEventListener("click",()=>{
  activeCatalog="characters";
  $("#showCharacters").setAttribute("aria-pressed","true");
  $("#showTeams").setAttribute("aria-pressed","false");
  $("#teamCatalog").hidden=true;$("#characterCatalog").hidden=false;$("#profilePage").hidden=true;
});
$("#showTeams").addEventListener("click",()=>{
  activeCatalog="teams";
  $("#showCharacters").setAttribute("aria-pressed","false");
  $("#showTeams").setAttribute("aria-pressed","true");
  $("#characterCatalog").hidden=true;$("#teamCatalog").hidden=false;$("#profilePage").hidden=true;
});
