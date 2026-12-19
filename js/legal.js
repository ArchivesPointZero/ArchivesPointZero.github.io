// Remplit les pages légales avec les informations de js/legal-config.js
document.querySelectorAll("[data-legal]").forEach(el => {
  const key = el.dataset.legal;
  const value = (typeof LEGAL !== "undefined" && LEGAL[key] ? String(LEGAL[key]) : "").trim();
  if (!value) { el.textContent = "[À compléter dans js/legal-config.js]"; el.classList.add("todo"); return; }
  if (key === "email") {
    const a = document.createElement("a");
    a.href = "mailto:" + value; a.textContent = value;
    el.replaceChildren(a);
  } else {
    el.textContent = value;
  }
});
