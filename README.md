# AubiPizza — Pizzeria artisanale à Aubignan

Site Next.js 14 / Tailwind / TypeScript pour la pizzeria AubiPizza.

## Installation

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Build production

```bash
npm run build
npm run start
```

## Structure

- `app/` — routes App Router (`/`, `/commande`)
- `components/` — composants UI réutilisables
- `lib/` — données (pizzas, avis, FAQ) et contexte panier
- `types/` — types TypeScript

## Ajouter une pizza

Éditer `lib/pizzas.ts` et ajouter un objet conforme au type `Pizza`.
Les catégories disponibles sont listées dans `types/index.ts`.

## V1 — limites actuelles

- Panier **frontend only** (localStorage)
- Formulaire de commande : soumission simulée (`console.log`) — brancher à un endpoint (email / API) pour la production
- Images : placeholders Unsplash, à remplacer par les photos réelles dans `public/pizzas/`

## SEO local

- Meta title/description orientés "pizzeria Aubignan"
- Open Graph basique
- Contenu localisé (adresse, zone de livraison, villes alentour)
