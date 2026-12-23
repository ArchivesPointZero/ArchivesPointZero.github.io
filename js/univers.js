// Page Personnages : liste, recherche et filtres

/* personnages */
let camp="tout";
const badge=i=>`<span class="mono-badge" aria-hidden="true">${i.img?`<img src="${i.img}" alt="">`:i.n.replace(/^(Le |La |L'|Les |Docteur )/,"").charAt(0)}</span>`;
function renderChars(){
  const q=$("#charq").value.trim().toLowerCase();
  const l=PERSOS.filter(p=>(camp==="tout"||p.c===camp)&&(p.n+p.r).toLowerCase().includes(q));
  $("#charf").innerHTML=CAMPS.map(([k,v])=>`<button data-k="${k}" aria-pressed="${k===camp}">${v}</button>`).join("");
  $("#chars").innerHTML=l.length?l.map(p=>`<button type="button" class="char selectable ${p.c}" data-person="${PERSOS.indexOf(p)}">${badge(p)}<h3>${p.n}</h3><span class="mono">${p.r}</span><p>Ouvrir la fiche →</p>${newTag(p)}${favMark("personnage",p.n)}</button>`).join(""):`<p class="empty">Aucun personnage ne correspond.</p>`;
}
$("#charf").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;camp=b.dataset.k;renderChars()});
$("#charq").addEventListener("input",renderChars);
