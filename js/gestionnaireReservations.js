/**
 * gestionnaireReservations.js
 * Contrôleur des réservations (classe GestionnaireReservations du diagramme de classes).
 * Fait le lien entre les pages (boundary), les objets (entity) et la BD.
 */
class GestionnaireReservations {
  constructor() {
    this.serviceCourriel = new ServiceCourriel();
  }

  /**
   * Séquence 2 : consulter les salles disponibles.
   * Le filtre (date, capacité) est optionnel (fragment opt).
   * @param {string} date        date choisie (AAAA-MM-JJ)
   * @param {number} capaciteMin capacité minimale (0 = aucun filtre)
   * @returns {{salle: Salle, creneauxLibres: string[]}[]}
   */
  consulterSalles(date, capaciteMin = 0) {
    const salles = BD.getSalles().filter((s) => s.capacite >= capaciteMin); // rechercher les salles
    // Fragment loop : pour chaque salle, on calcule ses créneaux libres.
    return salles.map((salle) => ({ salle, creneauxLibres: salle.getCreneauxLibres(date) }));
  }

  /**
   * Séquence 4 : retrouver les réservations liées à un courriel.
   * @param {string} courriel
   * @returns {Reservation[]} triées par date puis par heure
   */
  rechercherParCourriel(courriel) {
    const c = courriel.trim().toLowerCase();
    return BD.getReservations()
      .filter((r) => r.courriel.toLowerCase() === c)
      .sort((a, b) => (a.date + a.heureDebut).localeCompare(b.date + b.heureDebut));
  }

  /**
   * Séquence 4 : annuler une réservation.
   * Change le statut à ANNULEE, l'enregistre et envoie le courriel d'annulation.
   * @param {number} id identifiant de la réservation
   * @returns {boolean} true si l'annulation a réussi
   */
  annulerReservation(id) {
    const r = BD.getReservations().find((x) => x.id === id);
    if (!r || r.statut === StatutReservation.ANNULEE) return false;
    r.annuler();                                 // :Reservation.annuler()
    BD.enregistrerReservation(r);                // mettre le statut à ANNULEE
    this.serviceCourriel.envoyerAnnulation(r);   // courriel d'annulation (asynchrone)
    return true;
  }

  /**
   * Administration : consulter toutes les réservations.
   * @returns {Reservation[]}
   */
  consulterToutes() {
    return BD.getReservations()
      .sort((a, b) => (a.date + a.heureDebut).localeCompare(b.date + b.heureDebut));
  }
}
