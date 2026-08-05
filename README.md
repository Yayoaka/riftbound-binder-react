# Mes Binders

Application web personnelle pour cataloguer mes collections de cartes à collectionner (TCG) : recherche, filtres (extension, rareté, possession), suivi de quantité, compte utilisateur et synchronisation cloud entre appareils.

## Licences disponibles

- **Riftbound** — TCG League of Legends by Riot Games
- **Solo Leveling** — TCG Mapuniverse

Chaque licence a sa propre collection, indépendante des autres.

## Lancer le projet en local

**1. Installer les dépendances**
```bash
npm install
```

**2. Configurer les variables d'environnement**

Créer un fichier `.env` à la racine (voir `.env.example` pour le modèle) avec tes propres clés Supabase :
```
VITE_SUPABASE_URL=https://ton-projet.supabase.co
VITE_SUPABASE_ANON_KEY=ta-clé-anon-publique
```
Ces clés se trouvent dans Supabase → Project Settings → API.

**3. Lancer le serveur de dev**
```bash
npm run dev
```

Puis ouvrir l'URL affichée dans le terminal (par défaut `http://localhost:5173`).

## Technologies

- React + Vite
- React Router pour la navigation entre licences
- Supabase (authentification + base de données) pour la persistance et la synchronisation multi-appareils
- Données des cartes dans `src/data/` (un fichier JSON par set)

## Compte utilisateur

L'accès aux collections nécessite un compte (email + mot de passe). La création de compte envoie un email de confirmation à valider avant la première connexion.

## Ajouter des cartes

Éditer le fichier JSON correspondant dans `src/data/`. Chaque carte doit respecter cette structure :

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

## Ajouter un nouveau set à une licence existante

1. Créer le fichier JSON du set dans `src/data/`
2. L'importer dans `src/App.jsx` et l'ajouter au tableau fusionné correspondant (ex: `riftboundCards`)

## Ajouter une nouvelle licence

1. Créer un fichier JSON dans `src/data/`
2. L'importer dans `src/App.jsx`
3. Ajouter une `<Route>` protégée avec un composant `Binder` dédié (voir les routes existantes)
4. Ajouter l'entrée correspondante dans le tableau `licenses` de `src/pages/Home.jsx`

## Base de données (Supabase)

Table `collections` : une ligne par utilisateur et par licence (`storage_key`), contenant le tableau complet des cartes (`cards`, type `jsonb`). Row Level Security activée : chaque utilisateur ne peut lire/modifier que ses propres lignes.

## Build de production

```bash
npm run build
```

Génère un dossier `dist/` prêt à être déployé.