# Consultant Manager

Mini-application React pour gérer des consultants : afficher, ajouter, rechercher,
filtrer par technologie, changer la disponibilité et supprimer.

## Prérequis

- Node.js 20 ou plus récent
- npm

## Lancer l'application

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## Structure

```
src/
├── App.jsx                     # state principal + actions (ajout, suppression, statut) + filtres
├── components/
│   ├── Header.jsx              # titre + compteurs
│   ├── ConsultantList.jsx      # affiche la liste avec map()
│   ├── ConsultantCard.jsx      # affiche un consultant
│   └── ConsultantForm.jsx      # formulaire d'ajout + validation
└── data/consultants.js         # données de départ
public/consultants.json         # fausse API utilisée avec fetch()
```

## Notions React utilisées

JSX, composants, props, useState, useEffect, événements (onClick, onChange, onSubmit),
formulaires contrôlés, rendu conditionnel, map(), filter(), key, spread operator, immutabilité.
