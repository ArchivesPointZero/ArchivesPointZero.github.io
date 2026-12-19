// Comptes utilisateurs (Supabase) : connexion, inscription, déconnexion, profil, scores du quiz

let sb = null;             // client Supabase (null si la bibliothèque n'a pas pu se charger)
let currentUser = null;    // utilisateur connecté, ou null
let currentProfile = null; // profil { pseudo, bio, avatar_url, created_at }, ou null
const PSEUDO_RE = /^[A-Za-z0-9_.-]{3,20}$/;

function initAuth() {
  const box = $("#account");
  if (!window.supabase) { box.hidden = true; renderProfil(); renderProfilEdit(); return; } // hors ligne : le site reste utilisable
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  sb.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
  sb.auth.onAuthStateChange((_event, session) => setUser(session?.user || null));
  $("#authForm").addEventListener("submit", submitAuth);
  $("#authSwitch").addEventListener("click", () => setMode(authMode === "login" ? "signup" : "login"));
  $("#authClose").addEventListener("click", () => $("#authDialog").close());
}

function setUser(user) {
  const changed = (user?.id || null) !== (currentUser?.id || null);
  // Même utilisateur déjà chargé (rafraîchissement du jeton, retour sur l'onglet, e-mail modifié…) :
  // on met juste à jour l'objet, sans recharger ni effacer ce que la personne est en train de saisir.
  if (!changed && user && currentUser) { currentUser = user; return; }
  currentUser = user;
  if (!user) { currentProfile = null; setFavs([]); refreshFavUI(); }
  renderAccount();
  if (user) setTimeout(refreshAccount, 0); // différé : on n'appelle pas Supabase dans son propre callback
}
async function refreshAccount() {
  if (currentUser) { currentProfile = await loadProfile(); await loadFavorites(); refreshFavUI(); }
  renderAccount();
  renderProfil();
  if (location.hash === "#compte-modifier") renderProfilEdit();
  if ($("#startQuiz")) renderQuizIntro(); // rafraîchit "meilleur score"
}

/* --- barre du haut --- */
function displayName() {
  return currentProfile?.pseudo || (currentUser?.email || "").split("@")[0];
}
function avatarHTML(cls = "") {
  const url = currentProfile?.avatar_url;
  return url
    ? `<img class="avatar ${cls}" src="${esc(url)}" alt="">`
    : `<span class="avatar ${cls}" aria-hidden="true">${esc(displayName().charAt(0).toUpperCase())}</span>`;
}
/* pastilles (attribuées uniquement depuis Supabase, voir sql/badges.sql) */
const BADGES = { createur: { label: "Créateur", icon: "★" }, beta: { label: "Bêta", icon: "◆" } };
const BADGE_ORDER = ["createur", "beta"]; // ordre d'affichage
function badgeHTML(full) {
  // un compte peut avoir plusieurs pastilles (jamais deux fois la même)
  return (currentProfile?.badges || []).filter(k => BADGES[k]).map(k => {
    const b = BADGES[k];
    return full ? `<span class="badge badge-${k}">${b.icon} ${b.label}</span>`
                : `<span class="badge badge-${k} mini" title="${b.label}" aria-label="${b.label}">${b.icon}</span>`;
  }).join("");
}
function renderAccount() {
  const box = $("#account");
  if (currentUser) {
    box.innerHTML = `<a class="acc-user" href="#compte" title="Mon profil">${avatarHTML()}<span class="acc-name">${esc(displayName())}</span>${badgeHTML(false)}</a>
      <button class="btn small" id="logoutBtn">Déconnexion</button>`;
    $("#logoutBtn").onclick = async () => { await sb.auth.signOut(); if (location.hash.startsWith("#compte")) location.hash = "#accueil"; };
  } else {
    box.innerHTML = `<button class="btn small primary" id="loginBtn">Connexion</button>`;
    $("#loginBtn").onclick = openAuth;
  }
}

/* --- fenêtre de connexion / inscription --- */
let authMode = "login";
function setMode(mode) {
  authMode = mode;
  const login = mode === "login";
  $("#authTitle").textContent = login ? "Connexion" : "Créer un compte";
  $("#authSubmit").textContent = login ? "Se connecter" : "S'inscrire";
  $("#authSwitch").textContent = login ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter";
  $("#authPass").autocomplete = login ? "current-password" : "new-password";
  $("#pseudoRow").hidden = login;
  $("#authPseudo").required = !login;
  $("#consentRow").hidden = login;
  $("#authConsent").required = !login;
  $("#authMsg").textContent = "";
}
function openAuth() { setMode("login"); $("#authDialog").showModal(); }

async function submitAuth(e) {
  e.preventDefault();
  const email = $("#authMail").value.trim(), password = $("#authPass").value;
  const pseudo = $("#authPseudo").value.trim();
  const msg = $("#authMsg"), btn = $("#authSubmit");
  const fail = t => { msg.className = "auth-msg err"; msg.textContent = t; btn.disabled = false; };
  msg.className = "auth-msg"; msg.textContent = "Un instant…"; btn.disabled = true;

  let res;
  if (authMode === "login") {
    res = await sb.auth.signInWithPassword({ email, password });
  } else {
    if (!PSEUDO_RE.test(pseudo)) return fail("Pseudo : 3 à 20 caractères (lettres, chiffres, _ - .), sans espace ni accent.");
    if (!$("#authConsent").checked) return fail("Pour créer un compte, acceptez les conditions d'utilisation et la politique de confidentialité.");
    const { data: libre } = await sb.rpc("pseudo_disponible", { p: pseudo });
    if (libre === false) return fail("Ce pseudo est déjà pris, choisissez-en un autre.");
    res = await sb.auth.signUp({ email, password, options: { data: { pseudo, consent_at: new Date().toISOString() }, emailRedirectTo: location.origin + location.pathname } });
  }
  btn.disabled = false;
  if (res.error) return fail(authError(res.error));
  if (authMode === "signup" && !res.data.session) {
    msg.className = "auth-msg ok";
    msg.textContent = "Compte créé ! Cliquez sur le lien envoyé par e-mail pour le confirmer, puis connectez-vous.";
    return;
  }
  $("#authForm").reset();
  $("#authDialog").close();
}
function authError(err) {
  const m = (err.message || "").toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou mot de passe incorrect.";
  if (m.includes("already registered") || m.includes("already been registered")) return "Cette adresse e-mail est déjà utilisée par un compte.";
  if (m.includes("different from the old")) return "Le nouveau mot de passe doit être différent de l'ancien.";
  if (m.includes("password")) return "Mot de passe trop court (6 caractères minimum).";
  if (m.includes("email not confirmed")) return "Confirmez d'abord votre e-mail (lien reçu par courrier).";
  if (m.includes("rate limit")) return "Trop de tentatives, réessayez dans quelques minutes.";
  if (m.includes("database error")) return "Ce pseudo n'est pas utilisable, essayez-en un autre.";
  return "Une erreur est survenue : " + err.message;
}

/* --- profil --- */
async function loadProfile() {
  const { data } = await sb.from("profiles").select("pseudo,bio,avatar_url,created_at").eq("user_id", currentUser.id).maybeSingle();
  const { data: bd } = await sb.from("user_badges").select("badge").eq("user_id", currentUser.id);
  const badges = BADGE_ORDER.filter(k => (bd || []).some(r => r.badge === k));
  return data ? { ...data, badges } : null;
}

/* --- scores du quiz --- */
async function saveQuizScore(score, total) {
  if (!sb || !currentUser) return false;
  const { error } = await sb.from("quiz_scores").insert({ score, total });
  return !error;
}
async function fetchScores() {
  if (!sb || !currentUser) return [];
  const { data, error } = await sb.from("quiz_scores").select("score,total,created_at").order("created_at", { ascending: false }).limit(200);
  return error ? [] : data;
}
async function getQuizStats() {
  const data = await fetchScores();
  if (!data.length) return null;
  const best = data.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a));
  return { best, games: data.length };
}
