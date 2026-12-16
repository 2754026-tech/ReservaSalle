/**
 * ui.js
 * Fonctions d'affichage partagées par toutes les pages (menu, messages).
 */

/** Affiche le menu de navigation en haut de chaque page. */
function afficherMenu() {
  const page = location.pathname.split("/").pop() || "index.html";
  const liens = [
    ["index.html", "Accueil"],
    ["salles.html", "Salles disponibles"],
    ["reserver.html", "Réserver"],
    ["mes-reservations.html", "Mes réservations"],
    ["admin-salles.html", "Administration"],
  ];
  const items = liens.map(([href, texte]) =>
    `<li class="nav-item"><a class="nav-link ${page === href ? "active" : ""}" href="${href}">${texte}</a></li>`
  ).join("");
  const admin = Administrateur.estConnecte()
    ? `<button class="btn btn-outline-light btn-sm" id="btnDeconnexion">Déconnexion</button>`
    : `<a class="btn btn-outline-light btn-sm" href="connexion.html">Connexion admin</a>`;

  document.getElementById("menu").innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">RéservaSalle</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="nav">
          <ul class="navbar-nav me-auto">${items}</ul>${admin}
        </div>
      </div>
    </nav>`;

  const btn = document.getElementById("btnDeconnexion");
  if (btn) btn.addEventListener("click", () => {
    Administrateur.seDeconnecter();
    location.href = "index.html";
  });
}

/**
 * Affiche un message Bootstrap dans un conteneur.
 * @param {string} idConteneur
 * @param {"success"|"danger"|"warning"|"info"} type
 * @param {string} html
 */
function afficherMessage(idConteneur, type, html) {
  document.getElementById(idConteneur).innerHTML =
    `<div class="alert alert-${type}" role="alert">${html}</div>`;
}

/** Échappe le texte saisi par l'utilisateur avant de l'afficher (évite l'injection HTML). */
function echapper(texte) {
  const div = document.createElement("div");
  div.textContent = String(texte);
  return div.innerHTML;
}

/** @returns {string} la date du jour au format AAAA-MM-JJ */
function aujourdHui() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Valide grossièrement un courriel. */
function courrielValide(courriel) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(courriel.trim());
}

document.addEventListener("DOMContentLoaded", afficherMenu);
