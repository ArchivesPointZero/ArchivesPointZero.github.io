// Page Quiz : 10 questions tirées au hasard

/* quiz : 10 questions tirées au hasard dans la banque */
let qi=0,score=0,answered=false,quizRun=[];
const QUIZ_LENGTH=10;

async function renderQuizIntro(){
  const el=$("#quiz");
  el.innerHTML=`<span class="mono">Archives du Point Zéro · Épreuve de connaissances</span>
    <h3>Prêt à tester votre mémoire du lore ?</h3>
    <p>Chaque partie contient 10 questions choisies au hasard dans la banque du quiz. Une seule bonne réponse par question. Votre score sera affiché à la fin.</p>
    <p class="mono">${QZ.length} questions disponibles · 10 par partie</p>
    <div class="btns" style="margin-top:18px"><button class="btn primary" id="startQuiz">Commencer</button></div>`;
  $("#startQuiz").onclick=startQuiz;
  showQuizStats();
}
/* Meilleur score (compte connecté) ou invitation à se connecter */
async function showQuizStats(){
  const intro=$("#startQuiz");if(!intro)return;
  const box=document.createElement("p");
  if(typeof currentUser!=="undefined"&&currentUser){
    const st=await getQuizStats();
    if(!$("#startQuiz"))return;
    box.className="quiz-best";
    box.textContent=st?`Votre meilleur score : ${st.best.score} / ${st.best.total} · ${st.games} partie${st.games>1?"s":""} jouée${st.games>1?"s":""}`:"Aucune partie enregistrée pour l'instant : vos scores seront sauvegardés.";
  }else if(typeof sb!=="undefined"&&sb){
    box.className="quiz-hint";
    box.textContent="Connectez-vous pour sauvegarder vos scores.";
  }else return;
  intro.parentElement.after(box);
}
function startQuiz(){
  quizRun=[...QZ].sort(()=>Math.random()-.5).slice(0,QUIZ_LENGTH);
  qi=0;score=0;answered=false;
  renderQuiz();
}
function renderQuiz(){
  const el=$("#quiz");
  if(qi>=quizRun.length){
    const percent=Math.round(score/quizRun.length*100);
    let verdict,detail;
    if(score>=9){verdict="Grand connaisseur du lore !";detail="Impressionnant : vous maîtrisez presque tous les grands événements et mystères de l'histoire.";}
    else if(score>=7){verdict="Très bon connaisseur !";detail="Vous connaissez très bien l'univers de Fortnite. Quelques détails vous échappent encore.";}
    else if(score>=5){verdict="Connaissances solides";detail="Vous avez de bonnes bases. Quelques fiches de l'archive pourraient vous aider à progresser.";}
    else if(score>=3){verdict="Apprenti du lore";detail="Vous connaissez certains éléments, mais il reste beaucoup à découvrir dans les archives.";}
    else {verdict="Pas du tout… pour l'instant !";detail="Le lore est encore mystérieux pour vous. Explorez les chapitres, les personnages et les événements, puis retentez votre chance.";}
    el.innerHTML=`<span class="mono">Résultat final · ${percent} %</span>
      <div class="score">${score} / ${quizRun.length}</div>
      <h3>${verdict}</h3>
      <p class="lead">${detail}</p>
      <div class="btns" style="margin-top:18px">
        <button class="btn primary" id="again">Rejouer avec 10 nouvelles questions</button>
        <button class="btn" id="quizHome">Retour à l'accueil du quiz</button>
      </div>`;
    if(typeof saveQuizScore==="function"&&typeof currentUser!=="undefined"&&currentUser){
      saveQuizScore(score,quizRun.length).then(ok=>{
        if(ok)el.querySelector(".lead").insertAdjacentHTML("afterend",'<p class="quiz-best">Score enregistré sur votre compte.</p>');
      });
    }
    $("#again").onclick=startQuiz;
    $("#quizHome").onclick=renderQuizIntro;
    return;
  }
  const q=quizRun[qi];answered=false;
  el.innerHTML=`<span class="mono">Question ${qi+1} sur ${quizRun.length} · score ${score}</span>
    <h3>${q.q}</h3>
    <div class="opts">${q.o.map((o,i)=>`<button data-i="${i}">${o}</button>`).join("")}</div>
    <div id="fb"></div>`;
  el.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{
    if(answered)return;
    answered=true;
    const i=+b.dataset.i;
    if(i===q.a)score++;
    el.querySelectorAll(".opts button").forEach(x=>{
      x.disabled=true;
      if(+x.dataset.i===q.a)x.classList.add("ok");
      else if(x===b)x.classList.add("ko");
    });
    $("#fb").innerHTML=`<p class="expl">${q.e}</p>
      <div class="btns" style="margin-top:14px"><button class="btn primary" id="nx">${qi===quizRun.length-1?"Voir mon score final":"Question suivante"}</button></div>`;
    $("#nx").onclick=()=>{qi++;renderQuiz()};
  });
}
