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
        <h3>${esc(displayName())}</h3>
        ${badgeHTML(true)}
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
