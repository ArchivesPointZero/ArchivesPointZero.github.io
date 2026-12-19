// Page Glossaire : cartes et fiches

/* glossaire : catalogue cliquable et fiches détaillées à compléter dans le code */
function renderGl(){
  const q=$("#glq").value.trim().toLowerCase();
  const l=GLOSS.map((g,i)=>({...g,i})).filter(g=>(g.k+g.v).toLowerCase().includes(q));
  $("#gl").innerHTML=l.length?l.map(g=>`<button type="button" class="gl-card" data-glossary="${g.i}"><strong>${g.k}</strong><span>${g.v}</span><span class="mono">CONSULTER LA FICHE →</span>${favMark("glossaire",g.k)}</button>`).join(""):`<p class="empty">Aucun terme trouvé.</p>`;
}
function openGlossaryProfile(index){
  const g=GLOSS[index];
  if(!g)return;
  $("#glossaryCatalog").hidden=true;
  $("#glossaryProfile").hidden=false;
  $("#glossaryProfile").innerHTML=`
    <div class="event-profile-head">
      <div><span class="mono kicker">Fiche du glossaire</span><h3>${g.k}</h3><div style="margin-top:14px">${favBtn("glossaire",g.k)}</div></div>
      <button type="button" class="back-btn primary event-back" id="backToGlossary">← Retour au glossaire</button>
    </div>
    <section class="glossary-section"><h4>Définition</h4><p class="event-description">${g.v}</p></section>
    <section class="glossary-section"><h4>Origine et contexte</h4><p class="event-description">À compléter dans le code.</p></section>
    <section class="glossary-section"><h4>Rôle dans l'histoire</h4><p class="event-description">À compléter dans le code.</p></section>
    <section class="glossary-section"><h4>Première apparition</h4><p class="event-description">À compléter dans le code.</p></section>
    ${g.imgs&&g.imgs.length?galSection(g.imgs,"glossary-section","Image / illustration"):`<section class="glossary-section"><h4>Image / illustration</h4><div class="event-image-slot">EMPLACEMENT IMAGE<br>Ajoutez imgs:["chemin.webp"] à ce terme dans js/data/glossaire.js.</div></section>`}`;
  $("#backToGlossary").addEventListener("click",()=>{
    $("#glossaryProfile").hidden=true;
    $("#glossaryCatalog").hidden=false;
  });
}
$("#gl").addEventListener("click",e=>{
  const b=e.target.closest("[data-glossary]");
  if(b)openGlossaryProfile(Number(b.dataset.glossary));
});
$("#glq").addEventListener("input",renderGl);
