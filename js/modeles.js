/**
 * modeles.js
 * Classes du domaine de RéservaSalle.
 * Elles reprennent le diagramme de classes (Figure 3 du rapport UML) :
 * Utilisateur, Etudiant, Administrateur, Salle, Equipement, Reservation, StatutReservation.
 */

/** Énumération des statuts possibles d'une réservation. */
const StatutReservation = Object.freeze({
  CONFIRMEE: "CONFIRMEE",
  ANNULEE: "ANNULEE",
});

/**
 * Classe abstraite parent : regroupe les attributs communs
 * à l'étudiant et à l'administrateur (nom, courriel).
 */
class Utilisateur {
  constructor(id, nom, courriel) {
    if (new.target === Utilisateur) {
      throw new Error("Utilisateur est une classe abstraite.");
    }
    this.id = id;
    this.nom = nom;
    this.courriel = courriel;
  }

  /** @returns {string} le courriel de l'utilisateur */
  getCourriel() {
    return this.courriel;
  }
}

/**
 * Étudiant : n'a pas de compte (critère de PREM-10).
 * Il est identifié uniquement par son courriel.
 */
class Etudiant extends Utilisateur {
  /**
   * Retourne les réservations liées au courriel de l'étudiant.
   * @param {GestionnaireReservations} gestionnaire
   * @returns {Reservation[]}
   */
  consulterMesReservations(gestionnaire) {
    return gestionnaire.rechercherParCourriel(this.courriel);
  }
}

/** Administrateur : seul utilisateur qui se connecte avec un mot de passe. */
class Administrateur extends Utilisateur {
  constructor(id, nom, courriel, motDePasse) {
    super(id, nom, courriel);
    this.motDePasse = motDePasse;
  }

  /**
   * Séquence 1 : vérifie les identifiants dans la BD et ouvre la session.
   * @param {string} courriel
   * @param {string} mdp
   * @returns {boolean} true si les identifiants sont valides
   */
  static seConnecter(courriel, mdp) {
    const admin = BD.trouverAdmin(courriel); // rechercher admin par courriel
    if (admin && admin.motDePasse === mdp) {
      sessionStorage.setItem("adminConnecte", admin.courriel); // ouvrir la session
      return true;
    }
    return false;
  }

  /** Ferme la session de l'administrateur. */
  static seDeconnecter() {
    sessionStorage.removeItem("adminConnecte");
  }

  /** @returns {boolean} true si un administrateur est connecté */
  static estConnecte() {
    return sessionStorage.getItem("adminConnecte") !== null;
  }
}

/** Équipement d'une salle (agrégation : il existe même sans la salle). */
class Equipement {
  constructor(id, nom) {
    this.id = id;
    this.nom = nom;
  }
}

/** Salle réservable. Une salle contient ses réservations (composition). */
class Salle {
  constructor(id, nom, capacite, emplacement, equipementIds = []) {
    this.id = id;
    this.nom = nom;
    this.capacite = capacite;
    this.emplacement = emplacement;
    this.equipementIds = equipementIds;
  }

  /**
   * Indique si la salle est libre sur une plage horaire.
   * @param {string} date  format AAAA-MM-JJ
   * @param {string} debut format HH:MM
   * @param {string} fin   format HH:MM
   * @returns {boolean}
   */
  estDisponible(date, debut, fin) {
    return !BD.getReservations().some(
      (r) => r.salleId === this.id && r.date === date && r.chevauche(debut, fin)
    );
  }

  /**
   * Calcule les créneaux d'une heure encore libres (8 h à 20 h) pour une date.
   * @param {string} date
   * @returns {string[]} ex. ["08:00-09:00", "09:00-10:00"]
   */
  getCreneauxLibres(date) {
    const creneaux = [];
    for (let h = 8; h < 20; h++) {
      const debut = `${String(h).padStart(2, "0")}:00`;
      const fin = `${String(h + 1).padStart(2, "0")}:00`;
      if (this.estDisponible(date, debut, fin)) creneaux.push(`${debut}-${fin}`);
    }
    return creneaux;
  }

  /** Modifie les informations de la salle. */
  modifier(nom, capacite, emplacement) {
    this.nom = nom;
    this.capacite = capacite;
    this.emplacement = emplacement;
  }
}

/** Réservation d'une salle par un étudiant (identifié par son courriel). */
class Reservation {
  constructor(id, salleId, courriel, date, heureDebut, heureFin,
              statut = StatutReservation.CONFIRMEE, dateCreation = new Date().toISOString()) {
    this.id = id;
    this.salleId = salleId;
    this.courriel = courriel;
    this.date = date;
    this.heureDebut = heureDebut;
    this.heureFin = heureFin;
    this.statut = statut;
    this.dateCreation = dateCreation;
  }

  /** Passe la réservation au statut CONFIRMEE. */
  confirmer() {
    this.statut = StatutReservation.CONFIRMEE;
  }

  /** Passe la réservation au statut ANNULEE (séquence 4). */
  annuler() {
    this.statut = StatutReservation.ANNULEE;
  }

  /**
   * Vérifie si cette réservation chevauche une autre plage horaire.
   * Une réservation annulée ne bloque jamais le créneau.
   * @param {string} debut HH:MM
   * @param {string} fin   HH:MM
   * @returns {boolean}
   */
  chevauche(debut, fin) {
    if (this.statut === StatutReservation.ANNULEE) return false;
    // Les heures au format HH:MM se comparent correctement comme du texte.
    return debut < this.heureFin && fin > this.heureDebut;
  }
}
