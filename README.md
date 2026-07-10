# Riftbound Binder

Application web personnelle pour cataloguer ma collection de cartes Riftbound : recherche, filtres (extension, rareté, possession), suivi de quantité et sauvegarde automatique dans le navigateur.

## Lancer le projet en local

\`\`\`bash
npm install
npm run dev
\`\`\`

Puis ouvrir l'URL affichée dans le terminal (par défaut `http://localhost:5173`).

## Technologies

- React + Vite
- localStorage pour la persistance de la collection
- Données des cartes dans `src/data/cards.json`

## Build de production

\`\`\`bash
npm run build
\`\`\`

Génère un dossier `dist/` prêt à être déployé.