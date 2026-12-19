// Page Événements : frise et fiches

/* événements */
function renderEventCatalog(){
  $("#tl").innerHTML=EVTS.map((e,i)=>`
    <li>
      <button type="button" class="event-open" data-event="${i}">
        <span class="when">${e.d} · ${e.c}</span>
        <h3>${e.n}</h3>
        <p>${e.t}</p>
        <span class="mono">Ouvrir la fiche →</span>
        ${favMark("evenement",e.n)}
      </button>
    </li>`).join("");
}
function ytId(v){
  if(!v)return"";
  const m=String(v).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  return m?m[1]:/^[\w-]{11}$/.test(v)?v:"";
}
function openEventProfile(index){
  const e=EVTS[index];
  if(!e)return;
  $("#eventCatalog").hidden=true;
  $("#eventProfile").hidden=false;
  $("#eventProfile").innerHTML=`
    <div class="event-profile-head">
      <div>
        <span class="mono kicker">Fiche événement</span>
        <h3>${e.n}</h3>
        <div class="event-meta">
          <span><b>Date :</b> ${e.d}</span>
          <span><b>Chapitre :</b> ${e.c}</span>
          <span><b>Saison :</b> ${e.s}</span>
        </div>
        <div style="margin-top:14px">${favBtn("evenement",e.n)}</div>
      </div>
      <button type="button" class="back-btn primary event-back" id="backToEvents">← Retour aux événements</button>
    </div>
    <section>
      <h4>Description de l'événement</h4>
      <p class="event-description">${e.t}</p>
    </section>
    <section>
      <h4>Image de l'événement</h4>
      ${e.imgs&&e.imgs.length?`<div class="fiche-gal">${e.imgs.map(x=>typeof x==="string"?{img:x}:x).map(x=>`<button type="button" aria-label="Agrandir l'image${x.legende?" : "+esc(x.legende):""}"><img src="${esc(x.img)}" alt="${esc(x.alt||x.legende||e.n)}" loading="lazy" decoding="async">${x.legende?`<span>${esc(x.legende)}</span>`:""}</button>`).join("")}</div>`:`<div class="event-image-slot">EMPLACEMENT IMAGE<br>Ajoutez imgs:["chemin.webp"] à cet événement dans js/data/evenements.js.</div>`}
    </section>
    <section class="event-video">
      <h4>Vidéo de l'événement</h4>
      ${ytId(e.v)?`<a class="event-video-frame" href="https://www.youtube.com/watch?v=${ytId(e.v)}" target="_blank" rel="noopener" aria-label="Regarder la vidéo sur YouTube : ${e.n}" style="display:block;text-decoration:none"><img src="https://img.youtube.com/vi/${ytId(e.v)}/hqdefault.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:54px;border-radius:14px;background:#f00;display:grid;place-items:center;color:#fff;font-size:1.6rem">▶</span></a>`:`<div class="event-video-frame" style="display:grid;place-items:center;color:#aab3c8;text-align:center;padding:20px">Vidéo à venir</div>`}
    </section>`;
  $("#backToEvents").addEventListener("click",()=>{
    $("#eventProfile").hidden=true;
    $("#eventCatalog").hidden=false;
  });
}
$("#tl").addEventListener("click",e=>{
  const b=e.target.closest("[data-event]");
  if(b)openEventProfile(Number(b.dataset.event));
});
renderEventCatalog();
