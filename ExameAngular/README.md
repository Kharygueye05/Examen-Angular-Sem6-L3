# BadWallet Web Dashboard

Application Angular pour la gestion des portefeuilles électroniques BadWallet.

## Technologies

- Angular 17+
- RxJS
- Bootstrap 5
- Font Awesome 6
- Reactive Forms

## Fonctionnalités

### Espace Agent
- Listing des portefeuilles (paginé)
- Création d'un portefeuille
- Consultation par numéro de téléphone
- Dépôt et retrait

### Espace Client
- Tableau de bord avec solde en temps réel
- Transfert d'argent
- Paiement de factures
- Historique des transactions

## Installation

git clone https://github.com/Kharygueye05/ExameAngular.git
cd ExameAngular
npm install
ng serve

## Backend requis

L'application consomme les APIs :
- BadWallet API : http://localhost:8082/api/wallets
- Payment Service : http://localhost:8081

## Comptes de test

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| admin@badwallet.com | admin123 | ADMIN |
| agent@badwallet.com | agent123 | AGENT |
| client@badwallet.com | client123 | CLIENT |

## Structure

src/app/
├── core/          # Services, modèles, guards
├── features/      # Pages (public/private)
├── layouts/       # Headers
├── mocks/         # Données de test
└── shared/        # Pipes
