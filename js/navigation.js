// Navigation entre les vues + compte à rebours de la saison

const VIEWS=
[
  "accueil",
  "histoire",
  "personnages",
  "evenements",
  "glossaires",
  "quiz"
];

function show()
{
  let v=location.hash.slice(1);
  if(!VIEWS.includes(v))v="accueil";
  VIEWS.forEach(x=>{$("#v-"+x).hidden=x!==v});
  document.querySelectorAll("#nav a").forEach(a=>{if(a.dataset.v===v)a.setAttribute("aria-current","page");
  else a.removeAttribute("aria-current")});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",show);

/* compte à rebours jusqu'à la fin de la saison 1 */
const seasonEnd = new Date("2027-03-04T00:00:00+01:00").getTime();
function updateSeasonTimer()
{
  const el=$("#seasonTimer");
  if(!el)return;
  const remaining=seasonEnd-Date.now();
  if(remaining<=0)
  {
    el.textContent="La saison est terminée";
    return;
  }
  const totalSeconds=Math.floor(remaining/1000);
  const days=Math.floor(totalSeconds/86400);
  const hours=Math.floor((totalSeconds%86400)/3600);
  const minutes=Math.floor((totalSeconds%3600)/60);
  const seconds=totalSeconds%60;
  el.textContent=`${days} j · ${String(hours).padStart(2,"0")} h · ${String(minutes).padStart(2,"0")} min · ${String(seconds).padStart(2,"0")} s`;
}
updateSeasonTimer();
setInterval(updateSeasonTimer,1000);
