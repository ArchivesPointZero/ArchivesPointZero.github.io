// Page d'accueil : statistiques et frise des chapitres

/* accueil */
const nbS=CH.reduce((a,c)=>a+c.s.length,0);
$("#stats").innerHTML=[[CH.length,"chapitres et ères"],[nbS,"saisons détaillées"],[PERSOS.length,"personnages"],[EVTS.length,"événements en direct"]]
  .map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");
$("#strip").innerHTML=CH.map(c=>`<button data-c="${c.id}"><b>${c.n.replace("Chapitre ","Ch. ")}</b><span>${c.dates}</span></button>`).join("");
let curC=CH.length-1,curS=0;
$("#strip").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;openHistoire("br");curC=CH.findIndex(c=>c.id===b.dataset.c);curS=0;renderStory();location.hash="histoire";scrollToChap(curC)});
