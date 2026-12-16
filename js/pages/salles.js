/**
 * pages/salles.js — page « Salles disponibles » (séquence 2, PREM-7, PREM-8, PREM-17).
 */
const gestionnaire = new GestionnaireReservations();
const champDate = document.getElementById("date");
const champCapacite = document.getElementById("capacite");

/** Affiche une carte par salle avec ses créneaux libres pour la date choisie. */
function afficherSalles() {
  const date = champDate.value;
  const capaciteMin = parseInt(champCapacite.value, 10) || 0; // filtre optionnel
  const resultats = gestionnaire.consulterSalles(date, capaciteMin);
  const conteneur = document.getElementById("listeSalles");

  if (!resultats.length) {
    conteneur.innerHTML = `<div class="col-12"><div class="alert alert-warning">Aucune salle ne correspond au filtre.</div></div>`;
    return;
  }

  const equipements = BD.getEquipements();
  conteneur.innerHTML = resultats.map(({ salle, creneauxLibres }) => {
    const noms = salle.equipementIds
      .map((id) => equipements.find((e) => e.id === id))
      .filter(Boolean).map((e) => echapper(e.nom)).join(", ") || "Aucun";
    const badges = creneauxLibres.length
      ? creneauxLibres.map((c) => `<span class="badge text-bg-success creneau">${c}</span>`).join("")
      : `<span class="text-danger">Complet pour cette date</span>`;
    return `
      <div class="col-md-6 col-lg-4">
        <div class="card h-100 carte-salle"><div class="card-body">
          <h5 class="card-title">${echapper(salle.nom)}</h5>
          <p class="card-text mb-1"><strong>Capacité :</strong> ${salle.capacite} personnes</p>
          <p class="card-text mb-1"><strong>Emplacement :</strong> ${echapper(salle.emplacement)}</p>
          <p class="card-text mb-2"><strong>Équipements :</strong> ${noms}</p>
          <p class="mb-1 small text-muted">Créneaux libres le ${date} :</p>
          <div class="mb-3">${badges}</div>
          <a href="reserver.html?salle=${salle.id}&date=${date}" class="btn btn-sm btn-primary">Réserver cette salle</a>
        </div></div>
      </div>`;
  }).join("");
}

champDate.value = aujourdHui();
champDate.min = aujourdHui();
document.getElementById("formFiltre").addEventListener("submit", (e) => {
  e.preventDefault();
  afficherSalles();
});
afficherSalles();
