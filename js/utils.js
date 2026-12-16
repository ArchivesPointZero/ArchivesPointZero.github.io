// Utilitaires

const $ = s => document.querySelector(s);

// Protège un texte saisi par un utilisateur avant de l'insérer dans du HTML
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
