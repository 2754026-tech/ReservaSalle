/**
 * pages/mesReservations.js — page « Mes réservations » (séquence 4, PREM-9).
 * L'étudiant saisit son courriel, voit ses réservations et peut en annuler une.
 */
const gestionnaire = new GestionnaireReservations();
const modal = new bootstrap.Modal(document.getElementById("modalConfirmation"));
let idAAnnuler = null;

/** Recherche et affiche les réservations du courriel saisi. */
function afficherReservations() {
  const courriel = document.getElementById("courriel").value;
  const reservations = gestionnaire.rechercherParCourriel(courriel);
  const conteneur = document.getElementById("resultats");

  // Fragment alt : aucune réservation trouvée
  if (!reservations.length) {
    conteneur.innerHTML = "";
    afficherMessage("message", "warning", "Aucune réservation pour ce courriel.");
    return;
  }

  // Fragment loop : une ligne par réservation
  const lignes = reservations.map((r) => {
    const salle = BD.getSalle(r.salleId);
    const active = r.statut === StatutReservation.CONFIRMEE;
    return `
      <tr>
        <td>${r.id}</td>
        <td>${salle ? echapper(salle.nom) : "Salle supprimée"}</td>
        <td>${r.date}</td>
        <td>${r.heureDebut} – ${r.heureFin}</td>
        <td><span class="badge ${active ? "text-bg-success" : "text-bg-secondary"}">${r.statut}</span></td>
        <td>${active ? `<button class="btn btn-sm btn-outline-danger" data-id="${r.id}">Annuler</button>` : ""}</td>
      </tr>`;
  }).join("");

  conteneur.innerHTML = `
    <table class="table table-hover bg-white shadow-sm">
      <thead><tr><th>No</th><th>Salle</th><th>Date</th><th>Heures</th><th>Statut</th><th></th></tr></thead>
      <tbody>${lignes}</tbody>
    </table>`;

  // Clic sur « Annuler » : on demande une confirmation
  conteneur.querySelectorAll("button[data-id]").forEach((btn) =>
    btn.addEventListener("click", () => {
      idAAnnuler = parseInt(btn.dataset.id, 10);
      document.getElementById("texteConfirmation").textContent =
        `Voulez-vous vraiment annuler la réservation no ${idAAnnuler} ?`;
      modal.show();
    })
  );
}

document.getElementById("formCourriel").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("message").innerHTML = "";
  afficherReservations();
});

// Fragment opt : l'étudiant confirme l'annulation
document.getElementById("btnConfirmer").addEventListener("click", () => {
  modal.hide();
  if (gestionnaire.annulerReservation(idAAnnuler)) {
    afficherReservations();
    afficherMessage("message", "success",
      "Réservation annulée. Un courriel d'annulation vous a été envoyé.");
  } else {
    afficherMessage("message", "danger", "Impossible d'annuler cette réservation.");
  }
});
