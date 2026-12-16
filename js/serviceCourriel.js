/**
 * serviceCourriel.js
 * Acteur secondaire « Service courriel » (PREM-13, PREM-14).
 * Pour ce projet, l'envoi est simulé : le courriel est écrit dans la console
 * et conservé dans le localStorage (rs_courriels) pour pouvoir le vérifier.
 */
class ServiceCourriel {
  /**
   * Envoie le courriel de confirmation d'une réservation (séquence 3).
   * @param {Reservation} r
   */
  envoyerConfirmation(r) {
    const salle = BD.getSalle(r.salleId);
    this.envoyer(r.courriel, "Confirmation de votre réservation",
      `Votre réservation de la ${salle ? salle.nom : "salle"} le ${r.date} ` +
      `de ${r.heureDebut} à ${r.heureFin} est confirmée (no ${r.id}).`);
  }

  /**
   * Envoie le courriel d'annulation d'une réservation (séquence 4).
   * @param {Reservation} r
   */
  envoyerAnnulation(r) {
    const salle = BD.getSalle(r.salleId);
    this.envoyer(r.courriel, "Annulation de votre réservation",
      `Votre réservation no ${r.id} (${salle ? salle.nom : "salle"}, ${r.date}) a été annulée.`);
  }

  /**
   * Envoi asynchrone simulé : le système n'attend pas de réponse
   * (flèche asynchrone dans les diagrammes de séquence).
   */
  envoyer(destinataire, sujet, corps) {
    setTimeout(() => {
      const journal = JSON.parse(localStorage.getItem("rs_courriels") || "[]");
      journal.push({ destinataire, sujet, corps, date: new Date().toISOString() });
      localStorage.setItem("rs_courriels", JSON.stringify(journal));
      console.info(`[Courriel simulé] À : ${destinataire} | ${sujet} | ${corps}`);
    }, 0);
  }
}
