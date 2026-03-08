# QCM Intelligence Artificielle

Application React pour passer des QCM sur différents thèmes d'IA et Machine Learning.

## Thèmes disponibles

- **Apriori** — Règles d'association
- **Arbres de Décision** — Classification et régression
- **DBSCAN** — Clustering basé sur la densité
- **PCA / ACP** — Analyse en composantes principales
- **Régression** — Linéaire et non linéaire
- **SVM** — Machines à vecteurs de support

Chaque QCM contient **50 questions** et la note est affichée **sur 50**.

## Démarrage

```bash
cd qcm-app
npm install
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur.

## Build production

```bash
npm run build
```

Les fichiers sont générés dans le dossier `dist/`.

## Fonctionnalités

- Sélection du QCM par thème
- Navigation entre les questions (Précédent / Suivant)
- Barre de progression
- Note finale sur 50 avec pourcentage
- Détail des réponses (correctes / incorrectes)
- Recommencer le même QCM ou en choisir un autre
