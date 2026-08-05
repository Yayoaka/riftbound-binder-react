# Mes Binders

Application web personnelle pour cataloguer mes collections de cartes à collectionner (TCG) : recherche, filtres (extension, rareté, possession), suivi de quantité et sauvegarde automatique dans le navigateur.

## Licences disponibles

- **Riftbound** — TCG League of Legends by Riot Games
- **Solo Leveling** — TCG Mapuniverse

Chaque licence a sa propre collection, indépendante des autres (sauvegarde séparée).

## Lancer le projet en local

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée dans le terminal (par défaut `http://localhost:5173`).

## Technologies

- React + Vite
- React Router pour la navigation entre licences
- localStorage pour la persistance de chaque collection
- Données des cartes dans `src/data/` (un fichier JSON par licence)

## Ajouter des cartes

Éditer le fichier JSON correspondant dans `src/data/` (ex: `riftbound-cards-origine.json`). Chaque carte doit respecter cette structure :

```json
{
  "id": "identifiant-unique",
  "name": "Nom de la carte",
  "set": "Nom de l'extension",
  "rarity": "Rareté",
  "owned": false,
  "quantity": 0,
  "image": "url-ou-chemin-vers-image"
}
```

Les nouvelles cartes ajoutées au JSON apparaissent automatiquement, sans perdre la progression déjà sauvegardée.

## Ajouter une nouvelle licence

1. Créer un fichier JSON dans `src/data/`
2. L'importer dans `src/App.jsx`
3. Ajouter une `<Route>` avec un composant `Binder` dédié (voir les routes existantes)
4. Ajouter l'entrée correspondante dans le tableau `licenses` de `src/pages/Home.jsx`

## Build de production

```bash
npm run build
```

Génère un dossier `dist/` prêt à être déployé.