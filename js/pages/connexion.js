/**
 * pages/connexion.js — page de connexion de l'administrateur (séquence 1).
 */
document.getElementById("formConnexion").addEventListener("submit", (e) => {
  e.preventDefault();
  const courriel = document.getElementById("courriel").value;
  const mdp = document.getElementById("mdp").value;

  // Fragment alt : identifiants valides / invalides
  if (Administrateur.seConnecter(courriel, mdp)) {
    location.href = "admin-salles.html"; // afficher le tableau de bord
  } else {
    afficherMessage("message", "danger", "Courriel ou mot de passe incorrect.");
  }
});
