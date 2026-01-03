MicroLife 2D — Game Design Document (GDD) — Prototype MVP

Résumé (1 ligne)
MicroLife 2D — Every Action Matters : simulation de vie 2D navigateur où chaque action déclenche un mini‑jeu court, influant sur des stats persistantes et ponctuée d’anomalies imprévisibles.

Objectifs du jeu
- Accessible et rapide à prendre en main
- Profond et surprenant sur la durée
- Très rejouable (mini‑jeux variés + anomalies)
- Navigateur‑first, temps de chargement <3s

Public cible
- Joueurs casuals cherchant sessions courtes (5–30 min)
- Joueurs indies appréciant mécaniques originales et rejouabilité

Core loop
1) Choisir une action (Maison / Travail / Rue / Lieu spécial)
2) Lancer un mini‑jeu autonome (5–30s)
3) Résultat → ajustement instantané des stats + génération d’événements
4) Progression : déblocage de lieux, mini‑jeux, traits, fins

Stats principales
- Énergie
- Motivation
- Intelligence
- Social
- Santé
- Stabilité mentale

Chaque stat influence : difficultés des mini‑jeux, accès à zones/fins, probabilité d’anomalies

Mini‑jeux (MVP exemplaires)
- Travail — timing / précision (10–20s). Récompense : Argent/Motivation
- Manger — puzzle nutrition (10–20s). Récompense : Santé/Énergie
- Dormir — alignement / relaxation (10–30s). Récompense : Énergie/Stabilité mentale
- Parler — choix rapides + jauge sociale (10–20s). Récompense : Social/Motivation
- Étudier — memory / logique (15–30s). Récompense : Intelligence
- Marcher — éviter obstacles / découverte d’événements (10–20s). Récompense : Santé/événements secrets

Principes de conception des mini‑jeux
- Courtes (10–30s), boucle claire
- Contrôles clavier/souris, adaptables au tactile
- Facile à comprendre, difficile à maîtriser
- Possibilité d’ajustement dynamique via stats

Système d'Anomalies (élément différenciant)
- Déclenchement aléatoire ou conditionnel (p. ex. bas niveau de stabilité mentale)
- Effets temporaires (5–60s) : inversion de règles, mélanges de mini‑jeux, altération du temps, messages méta
- But : surprendre et créer émergence narrative

Monde & Interface
- Vue 2D minimaliste (top‑down ou side‑view) avec sprites/icônes
- Carte découpée en zones (Maison, Travail, Rue, Lieux spéciaux)
- UI légère : barre de stats, horloge, journal d’événements, notifications d’anomalies
- Mobile : UI scalable et contrôles tactiles simples

Progression et fins
- Déblocage de mini‑jeux, nouveaux lieux, traits permanents
- Fins multiples : vie stable, chaos total, éveil/lucidité, boucle infinie

Architecture technique (proposition MVP)
- Stack : HTML5 + Phaser 3 (JS) ou Godot Web (option) + Canvas
- Mini‑jeux modularisés (modules JS chargés dynamiquement)
- API mini‑jeu minimale :
  - init(context)
  - start(params): Promise<Result>
  - update(dt)
  - end()
  - Result = {deltaStats: {stat: number}, events: [Event], score: number}
- Sauvegarde : LocalStorage (JSON versionné), autosave après action
- Perf : lazy‑loading des minigames, assets compressés, cache, loader léger

MVP (Priorités)
- Noyau jouable : déplacement, sélection d’action, loader de mini‑jeux
- 4 mini‑jeux (Travail, Manger, Dormir, Parler)
- Barre de stats, journal d’événements, horloge
- Système d’Anomalies basique (2–3 anomalies)
- Sauvegarde locale + responsive mobile
- Démo web optimisée (<3s)

Roadmap courte
- Sprint 1 (1 semaine) : GDD final + scaffolding repo + prototype noyau
- Sprint 2 (2 semaines) : 2 mini‑jeux, UI/HUD, sauvegarde
- Sprint 3 (2 semaines) : 2 mini‑jeux restants, anomalies, mobile, sons
- Sprint 4 (1–2 semaines) : polish, équilibrage, tests, déploiement démo

Assets & Sound
- Palette minimale d’assets pixel / vectoriels pour rapidité
- FX courts (clicks, success/fail), 1–2 loops d’ambiance

Mesures & test
- Sessions de jeu locales, journaux d’événements (non‑personnel)
- Ajustements d’équilibrage via playtests

Livrables attendus (MVP)
- Repo Git avec structure claire (`src/engine`, `src/minigames`)
- `GDD.md`, `README.md`, démo web hébergée
- Tests unitaires pour l’API mini‑jeux

Notes finales
Le projet vise la rapidité de mise en place, modularité et haut potentiel d’itération : commencer petit, itérer en ajoutant mini‑jeux et anomalies qui changent profondément l’expérience.

--
Auteur: MicroLife Team — Prototype MVP
Date: 2025-12-31
