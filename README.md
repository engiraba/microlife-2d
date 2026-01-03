# MicroLife 2D — Prototype

Prototype minimal pour MicroLife 2D (MVP)

Prerequisites
- Node.js (16+)
- npm

Install

```
npm install
```

Run dev server

```
npm run dev
```

Run tests

```
npm test
```

Gameplay overview
- Déplacez le personnage (WASD / flèches)
- Appuyez sur `E` pour ouvrir le menu d'actions
- Choisissez `Travail`, `Manger`, `Dormir` ou `Parler` pour lancer un mini‑jeu (POC)
- Appuyez sur `Trigger Anomaly` (bouton) pour forcer une anomalie (debug)

Structure
- `src/engine` — core (game manager, save, anomalies)
- `src/scenes` — Phaser scenes
- `src/minigames` — mini‑games (modules chargés à la demande)
- `assets/` — images / audio

Notes
Ce prototype met l'accent sur la modularité des mini‑jeux (lazy loading), un système d'anomalies prototype, et persistance via LocalStorage.

Export / Import de sauvegarde
- Utilisez le bouton **Export Save** pour télécharger un fichier JSON de sauvegarde.
- Utilisez **Import Save** pour charger un fichier précédemment exporté.

Contrôles mobiles
- Si un appareil tactile est détecté (ou petite résolution), le jeu affiche des boutons tactiles (déplacement + interaction).

Audio & FX
- Le prototype utilise un son généré via WebAudio pour signifier succès/échec dans les mini‑jeux (POC).

Déploiement (Netlify / Vercel)

Netlify (recommandé pour demo rapide)
1. Créez un compte sur https://app.netlify.com
2. Connectez votre dépôt GitHub et sélectionnez le repo `microlife-2d`.
3. Configurez la commande de build: `npm run build` et le dossier de publication: `dist`.
4. (Optionnel) Ajoutez `netlify.toml` (fourni) pour configuration et `_redirects` (fichier `public/_redirects`) pour le routage SPA.
5. Deployez — Netlify construira automatiquement et servira le contenu.

Vercel
1. Créez un compte sur https://vercel.com
2. Importez le repo et choisissez `npm run build` comme commande de build.
3. Le fichier `vercel.json` fourni assure un routage correct vers `index.html`.

Conseils perf
- Les mini‑jeux sont chargés dynamiquement via `import()` pour réduire le bundle initial.
- Pour un déploiement public, minifiez et compressez les assets (gzip/brotli via Netlify/Vercel config).
- Mesurez via Lighthouse et réduisez les assets non critiques au chargement initial.

