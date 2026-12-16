# RéservaSalle

Application web qui permet aux étudiants de **consulter les salles disponibles** et de **réserver une salle pour travailler en équipe**. Un administrateur gère les salles et consulte toutes les réservations.

Projet d'équipe – Collège La Cité · Yvan Francis Onana et Alexis Brazeau

## Fonctionnalités

| Fonctionnalité | Story Jira | Séquence UML | Responsable |
|---|---|---|---|
| Consulter les salles disponibles et leurs créneaux libres, avec filtre date / capacité | PREM-7, 8, 17 | Séquence 2 | Yvan |
| Retrouver ses réservations avec son courriel et en annuler une | PREM-9 | Séquence 4 | Yvan |
| Connexion de l'administrateur | — | Séquence 1 | Yvan |
| Réserver une salle avec vérification des conflits d'horaire | PREM-10, 11, 12 | Séquence 3 | Alexis |
| Courriel de confirmation et d'annulation (simulé) | PREM-13, 14 | Séquences 3 et 4 | Alexis |
| Ajouter / supprimer une salle, consulter toutes les réservations | PREM-16 | Séquence 5 | Alexis |

L'étudiant n'a pas de compte : il est identifié par son courriel (critère d'acceptation de PREM-10). Seul l'administrateur se connecte.

## Technologies utilisées

- HTML5, CSS3
- JavaScript (ES6+, classes)
- Bootstrap 5.3 (CDN)
- `localStorage` du navigateur comme base de données
- Git et GitHub

## Structure du projet

```
ReservaSalle/
├── index.html               Accueil
├── salles.html              Salles disponibles (séquence 2)
├── mes-reservations.html    Mes réservations + annulation (séquence 4)
├── connexion.html           Connexion administrateur (séquence 1)
├── reserver.html            Réserver une salle (séquence 3)
├── admin-salles.html        Administration des salles (séquence 5)
├── css/style.css
└── js/
    ├── modeles.js                   Classes du diagramme de classes
    ├── bd.js                        Base de données (localStorage)
    ├── serviceCourriel.js           Service courriel (simulé)
    ├── ui.js                        Menu et messages partagés
    ├── gestionnaireReservations.js  Contrôleur des réservations
    ├── gestionnaireSalles.js        Contrôleur des salles
    └── pages/                       Script de chaque page
```

## Lien avec la conception UML

Les noms du code reprennent le diagramme de classes et les diagrammes de séquence :

- **Entités** : `Utilisateur`, `Etudiant`, `Administrateur`, `Salle`, `Equipement`, `Reservation`, `StatutReservation`
- **Contrôleurs** : `GestionnaireReservations` (`consulterSalles`, `rechercherParCourriel`, `annulerReservation`, `verifierConflit`, `reserver`, `consulterToutes`) et `GestionnaireSalles` (`validerDonnees`, `ajouterSalle`, `modifierSalle`, `supprimerSalle`)
- **Service** : `ServiceCourriel` (`envoyerConfirmation`, `envoyerAnnulation`)
- **Pages** : jouent le rôle des *boundary* (PageSalles, PageMesReservations, etc.)

## Installation et exécution

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/<utilisateur>/ReservaSalle.git
   cd ReservaSalle
   ```
2. Ouvrir `index.html` dans un navigateur (Chrome, Edge ou Firefox).
   Option recommandée : dans VS Code, clic droit sur `index.html` → **Open with Live Server**.
3. Une connexion Internet est nécessaire pour charger Bootstrap.

Aucune installation de serveur ou de base de données n'est requise. Au premier lancement, trois salles et des équipements sont créés automatiquement.

**Compte administrateur de démonstration** : `admin@reservasalle.ca` / `admin123`

Pour remettre les données à zéro : outils de développement (F12) → Application → Local Storage → supprimer les clés `rs_`. Les courriels simulés sont visibles dans la console (F12) et dans la clé `rs_courriels`.
