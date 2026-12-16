/**
 * bd.js
 * Simule la base de données avec le localStorage du navigateur.
 * Correspond au participant « BD » des diagrammes de séquence.
 * Les données sont converties en objets des classes de modeles.js.
 */
const BD = {
  CLES: {
    salles: "rs_salles",
    reservations: "rs_reservations",
    equipements: "rs_equipements",
    admins: "rs_admins",
  },

  /** Lit un tableau JSON dans le localStorage. */
  lire(cle) {
    return JSON.parse(localStorage.getItem(cle) || "[]");
  },

  /** Écrit un tableau JSON dans le localStorage. */
  ecrire(cle, donnees) {
    localStorage.setItem(cle, JSON.stringify(donnees));
  },

  /** Retourne le prochain identifiant disponible pour une table. */
  prochainId(cle) {
    const lignes = this.lire(cle);
    return lignes.length ? Math.max(...lignes.map((l) => l.id)) + 1 : 1;
  },

  /** Insère des données de départ la première fois que l'application est ouverte. */
  initialiser() {
    if (localStorage.getItem(this.CLES.salles)) return;
    this.ecrire(this.CLES.equipements, [
      { id: 1, nom: "Projecteur" },
      { id: 2, nom: "Tableau blanc" },
      { id: 3, nom: "Écran TV" },
      { id: 4, nom: "Visioconférence" },
    ]);
    this.ecrire(this.CLES.salles, [
      { id: 1, nom: "Salle A-101", capacite: 4, emplacement: "Pavillon A, 1er étage", equipementIds: [2] },
      { id: 2, nom: "Salle B-204", capacite: 8, emplacement: "Pavillon B, 2e étage", equipementIds: [1, 2] },
      { id: 3, nom: "Salle C-310", capacite: 12, emplacement: "Pavillon C, 3e étage", equipementIds: [1, 3, 4] },
    ]);
    this.ecrire(this.CLES.reservations, []);
    // Compte de démonstration (projet scolaire : mot de passe en clair).
    this.ecrire(this.CLES.admins, [
      { id: 1, nom: "Admin", courriel: "admin@reservasalle.ca", motDePasse: "admin123" },
    ]);
  },

  // ----- Salles -----
  getSalles() {
    return this.lire(this.CLES.salles).map(
      (s) => new Salle(s.id, s.nom, s.capacite, s.emplacement, s.equipementIds)
    );
  },
  getSalle(id) {
    return this.getSalles().find((s) => s.id === id) || null;
  },
  enregistrerSalle(salle) {
    const salles = this.lire(this.CLES.salles).filter((s) => s.id !== salle.id);
    salles.push(salle);
    this.ecrire(this.CLES.salles, salles);
  },
  supprimerSalle(id) {
    this.ecrire(this.CLES.salles, this.lire(this.CLES.salles).filter((s) => s.id !== id));
  },
  salleNomExiste(nom) {
    return this.getSalles().some((s) => s.nom.toLowerCase() === nom.trim().toLowerCase());
  },

  // ----- Équipements -----
  getEquipements() {
    return this.lire(this.CLES.equipements).map((e) => new Equipement(e.id, e.nom));
  },

  // ----- Réservations -----
  getReservations() {
    return this.lire(this.CLES.reservations).map(
      (r) => new Reservation(r.id, r.salleId, r.courriel, r.date,
                             r.heureDebut, r.heureFin, r.statut, r.dateCreation)
    );
  },
  enregistrerReservation(reservation) {
    const liste = this.lire(this.CLES.reservations).filter((r) => r.id !== reservation.id);
    liste.push(reservation);
    this.ecrire(this.CLES.reservations, liste);
  },
  supprimerReservationsDeSalle(salleId) {
    this.ecrire(this.CLES.reservations,
      this.lire(this.CLES.reservations).filter((r) => r.salleId !== salleId));
  },

  // ----- Administrateurs -----
  trouverAdmin(courriel) {
    const a = this.lire(this.CLES.admins)
      .find((x) => x.courriel.toLowerCase() === courriel.trim().toLowerCase());
    return a ? new Administrateur(a.id, a.nom, a.courriel, a.motDePasse) : null;
  },
};

BD.initialiser();
