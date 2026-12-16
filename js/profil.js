// Page "Mon profil" (consultation) et page "Modifier mon profil" (pseudo, bio, photo)

let newAvatarBlob = null;   // photo choisie, pas encore enregistrée
let removeAvatar = false;   // true si l'utilisateur veut retirer sa photo
let profilFlash = "";       // message affiché une fois sur la page profil après une modification

async function renderProfil() {
  const el = $("#profil");
  if (!el) return;
  if (!currentUser) {
    el.innerHTML = `<div class="quiz"><h3>Connectez-vous pour voir votre profil</h3>
      <p class="lead">Votre profil rassemble vos scores au quiz, votre pseudo, votre bio et votre photo.</p>
      <div class="btns" style="margin-top:18px"><button class="btn primary" id="profLogin">Connexion</button></div></div>`;
    const b = $("#profLogin"); if (b) b.onclick = openAuth;
    return;
  }
  const scores = await fetchScores();
  if (!currentUser) return; // déconnecté pendant le chargement
  const p = currentProfile || {};
  const games = scores.length;
  const best = games ? scores.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a)) : null;
  const avg = games ? Math.round(scores.reduce((s, x) => s + x.score / x.total, 0) / games * 100) : null;
  const since = p.created_at ? new Date(p.created_at).toLocaleDateString("fr-FR", { month: "long", year: "numeric" }) : "";
  const fmt = d => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

  $("#profil").innerHTML = `
    <div class="prof-head">
      ${avatarHTML("big")}
      <div>
        <h3>${esc(displayName())}${badgeHTML(true)}</h3>
        <span class="mono">${esc(currentUser.email)}${since ? " · membre depuis " + since : ""}</span>
        <p class="prof-bio">${p.bio ? esc(p.bio) : "<em>Pas encore de bio.</em>"}</p>
        <a class="btn primary small" href="#compte-modifier" style="margin-top:14px">Modifier mon profil</a>
      </div>
    </div>

    <span class="mono kicker">Mes scores au quiz</span>
    <div class="pstats">
      <div class="pstat"><strong>${best ? best.score + " / " + best.total : "–"}</strong><span>Meilleur score</span></div>
      <div class="pstat"><strong>${games}</strong><span>Partie${games > 1 ? "s" : ""} jouée${games > 1 ? "s" : ""}</span></div>
      <div class="pstat"><strong>${avg === null ? "–" : avg + " %"}</strong><span>Moyenne</span></div>
    </div>
    ${games ? `<ul class="hist">${scores.slice(0, 10).map(s => `<li><span>${fmt(s.created_at)}</span><strong>${s.score} / ${s.total}</strong></li>`).join("")}</ul>`
            : `<p class="quiz-hint">Aucune partie enregistrée. <a href="#quiz">Faire le quiz</a></p>`}

    <span class="mono kicker" style="margin-top:32px">Mes favoris</span>
    ${favSection()}

`;
  if (profilFlash) { $("#profil").insertAdjacentHTML("afterbegin", `<p class="auth-msg ok">${profilFlash}</p>`); profilFlash = ""; }
}

/* --- page "Modifier mon profil" --- */
async function renderProfilEdit() {
  const el = $("#profilEdit");
  if (!el) return;
  if (!currentUser) {
    el.innerHTML = `<div class="quiz"><h3>Connectez-vous pour modifier votre profil</h3>
      <div class="btns" style="margin-top:18px"><button class="btn primary" id="editLogin">Connexion</button></div></div>`;
    const b = $("#editLogin"); if (b) b.onclick = openAuth;
    return;
  }
  newAvatarBlob = null; removeAvatar = false;
  const p = currentProfile || {};
  el.innerHTML = `
    <form id="profForm" class="prof-form">
      <div class="prof-photo">
        <div id="avatarPreview">${avatarHTML("big")}</div>
        <div>
          <label class="btn small" for="avatarFile">Choisir une photo</label>
          <input id="avatarFile" type="file" accept="image/png,image/jpeg,image/webp" hidden>
          <button type="button" class="btn small" id="avatarRemove"${p.avatar_url ? "" : " hidden"}>Retirer</button>
          <p class="quiz-hint">PNG, JPG ou WebP. Elle sera recadrée en carré.</p>
        </div>
      </div>
      <label for="profPseudo">Pseudo</label>
      <input id="profPseudo" value="${esc(p.pseudo || "")}" maxlength="20" required autocomplete="nickname">
      <label for="profBio">Bio <span class="mono" id="bioCount"></span></label>
      <textarea id="profBio" rows="4" maxlength="300" placeholder="Parlez de vous, de votre chapitre préféré…">${esc(p.bio || "")}</textarea>
      <div class="btns" style="margin-top:16px"><button class="btn primary" id="profSave" type="submit">Enregistrer</button><a class="btn" href="#compte">Annuler</a></div>
      <p class="auth-msg" id="profMsg" role="status"></p>
    </form>`;

  const bio = $("#profBio"), count = $("#bioCount");
  const upd = () => count.textContent = bio.value.length + " / 300";
  bio.addEventListener("input", upd); upd();
  $("#avatarFile").addEventListener("change", onAvatarPicked);
  $("#avatarRemove").addEventListener("click", () => {
    newAvatarBlob = null; removeAvatar = true;
    $("#avatarPreview").innerHTML = `<span class="avatar big">${esc(displayName().charAt(0).toUpperCase())}</span>`;
    $("#avatarRemove").hidden = true;
  });
  $("#profForm").addEventListener("submit", saveProfil);
  renderSecurity(el);
}

/* Recadre en carré 256×256 et convertit en JPEG léger */
function resizeAvatar(file, size = 256) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const s = Math.min(img.width, img.height), c = document.createElement("canvas");
      c.width = c.height = size;
      c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url);
      c.toBlob(b => b ? resolve(b) : reject(new Error("conversion")), "image/jpeg", 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("image")); };
    img.src = url;
  });
}
async function onAvatarPicked(e) {
  const f = e.target.files[0], msg = $("#profMsg");
  if (!f) return;
  if (!/^image\//.test(f.type) || f.size > 10 * 1024 * 1024) {
    msg.className = "auth-msg err"; msg.textContent = "Choisissez une image de moins de 10 Mo."; return;
  }
  try {
    newAvatarBlob = await resizeAvatar(f); removeAvatar = false;
    $("#avatarPreview").innerHTML = `<img class="avatar big" alt="" src="${URL.createObjectURL(newAvatarBlob)}">`;
    $("#avatarRemove").hidden = false; msg.textContent = "";
  } catch { msg.className = "auth-msg err"; msg.textContent = "Impossible de lire cette image."; }
}

async function saveProfil(e) {
  e.preventDefault();
  const msg = $("#profMsg"), btn = $("#profSave");
  const pseudo = $("#profPseudo").value.trim(), bio = $("#profBio").value.trim();
  const fail = t => { msg.className = "auth-msg err"; msg.textContent = t; btn.disabled = false; };
  if (!PSEUDO_RE.test(pseudo)) return fail("Pseudo : 3 à 20 caractères (lettres, chiffres, _ - .), sans espace ni accent.");
  btn.disabled = true; msg.className = "auth-msg"; msg.textContent = "Enregistrement…";

  let avatar_url = currentProfile?.avatar_url || null;
  const path = `${currentUser.id}/avatar.jpg`;
  if (newAvatarBlob) {
    const up = await sb.storage.from("avatars").upload(path, newAvatarBlob, { upsert: true, contentType: "image/jpeg" });
    if (up.error) return fail("Échec de l'envoi de la photo : " + up.error.message);
    avatar_url = sb.storage.from("avatars").getPublicUrl(path).data.publicUrl + "?v=" + Date.now();
  } else if (removeAvatar) {
    await sb.storage.from("avatars").remove([path]);
    avatar_url = null;
  }
  const { error } = await sb.from("profiles").upsert({ user_id: currentUser.id, pseudo, bio, avatar_url, updated_at: new Date().toISOString() });
  if (error) return fail(error.code === "23505" ? "Ce pseudo est déjà pris." : "Erreur : " + error.message);

  currentProfile = await loadProfile();
  renderAccount();
  profilFlash = "Profil enregistré ✔";
  location.hash = "#compte"; // ramène à la page profil (le message s'y affiche)
}

window.addEventListener("hashchange", () => {
  if (location.hash === "#compte") renderProfil();
  if (location.hash === "#compte-modifier") renderProfilEdit();
});


/* --- Sécurité : changer d'e-mail et de mot de passe --- */
function renderSecurity(el) {
  el.insertAdjacentHTML("beforeend", `
    <span class="mono kicker" style="margin-top:44px">Sécurité du compte</span>

    <form id="mailForm" class="prof-form">
      <h3 class="prof-sub">Changer d'adresse e-mail</h3>
      <p class="quiz-hint">Adresse actuelle : <strong>${esc(currentUser.email)}</strong></p>
      <label for="newMail">Nouvelle adresse e-mail</label>
      <input id="newMail" type="email" autocomplete="email" required>
      <label for="mailPass">Mot de passe actuel</label>
      <input id="mailPass" type="password" autocomplete="current-password" required>
      <div class="btns" style="margin-top:16px"><button class="btn primary" id="mailSave" type="submit">Changer l'e-mail</button></div>
      <p class="auth-msg" id="mailMsg" role="status"></p>
    </form>

    <form id="passForm" class="prof-form">
      <h3 class="prof-sub">Changer de mot de passe</h3>
      <label for="oldPass">Mot de passe actuel</label>
      <input id="oldPass" type="password" autocomplete="current-password" required>
      <label for="newPass">Nouveau mot de passe</label>
      <input id="newPass" type="password" minlength="6" autocomplete="new-password" required>
      <label for="newPass2">Confirmer le nouveau mot de passe</label>
      <input id="newPass2" type="password" minlength="6" autocomplete="new-password" required>
      <p class="quiz-hint">6 caractères minimum, 8 ou plus recommandé.</p>
      <div class="btns" style="margin-top:16px"><button class="btn primary" id="passSave" type="submit">Changer le mot de passe</button></div>
      <p class="auth-msg" id="passMsg" role="status"></p>
    </form>`);
  $("#mailForm").addEventListener("submit", changeEmail);
  $("#passForm").addEventListener("submit", changePassword);
}

/* Vérifie le mot de passe actuel avec un client temporaire (aucune session n'est modifiée ni enregistrée) */
async function checkPassword(pw) {
  const tmp = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const { error } = await tmp.auth.signInWithPassword({ email: currentUser.email, password: pw });
  return !error;
}

async function changeEmail(e) {
  e.preventDefault();
  const msg = $("#mailMsg"), btn = $("#mailSave");
  const email = $("#newMail").value.trim(), pw = $("#mailPass").value;
  const fail = t => { msg.className = "auth-msg err"; msg.textContent = t; btn.disabled = false; };
  if (email.toLowerCase() === (currentUser.email || "").toLowerCase()) return fail("C'est déjà votre adresse actuelle.");
  btn.disabled = true; msg.className = "auth-msg"; msg.textContent = "Vérification…";
  if (!(await checkPassword(pw))) return fail("Mot de passe actuel incorrect.");
  const { error } = await sb.auth.updateUser({ email }, { emailRedirectTo: location.origin + location.pathname });
  if (error) return fail(authError(error));
  btn.disabled = false;
  $("#mailForm").reset();
  msg.className = "auth-msg ok";
  msg.textContent = "Demande envoyée. Cliquez sur le lien reçu par e-mail (sur la nouvelle adresse, et peut-être aussi sur l'ancienne) pour valider le changement.";
}

async function changePassword(e) {
  e.preventDefault();
  const msg = $("#passMsg"), btn = $("#passSave");
  const oldPw = $("#oldPass").value, pw = $("#newPass").value, pw2 = $("#newPass2").value;
  const fail = t => { msg.className = "auth-msg err"; msg.textContent = t; btn.disabled = false; };
  if (pw.length < 6) return fail("Mot de passe trop court (6 caractères minimum).");
  if (pw !== pw2) return fail("Les deux nouveaux mots de passe ne sont pas identiques.");
  if (pw === oldPw) return fail("Le nouveau mot de passe doit être différent de l'ancien.");
  btn.disabled = true; msg.className = "auth-msg"; msg.textContent = "Vérification…";
  if (!(await checkPassword(oldPw))) return fail("Mot de passe actuel incorrect.");
  const { error } = await sb.auth.updateUser({ password: pw });
  if (error) return fail(authError(error));
  btn.disabled = false;
  $("#passForm").reset();
  msg.className = "auth-msg ok";
  msg.textContent = "Mot de passe modifié ✔";
}
