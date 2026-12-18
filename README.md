# Babel Front

Interface web de la bibliothèque **Babel** (projet BUT MMI 3, ressource R5.05), construite avec Angular et Tailwind CSS.
Elle consomme l'API du back [laravel-babel](https://github.com/withRen/laravel-babel) (contrat `docs/openapi.yaml`, jetons Bearer Sanctum, routes `/api/v1` et `/api/v1/app`).

> **État du dépôt (18/12/2026)** : le squelette Angular 22 + Tailwind (généré avec Angular CLI 22.2.7) est importé et se construit ; le build et les 2 tests de base passent. Aucun écran métier n'est encore écrit.

## Prérequis

- Node.js 22.22 ou plus (ou 24.15 ou plus) et npm 10 (`packageManager` du squelette : npm@10.9.9)
- Angular 22 (installé via les dépendances du projet, pas de CLI globale : on utilise `npx ng`)
- Tailwind CSS 4 (via `@tailwindcss/postcss`, déjà dans les dépendances)
- Le back [laravel-babel](https://github.com/withRen/laravel-babel) lancé en local (par défaut sur `http://localhost:8000`) pour avoir des données

## Installation

```bash
git clone https://github.com/withRen/Babel-Front.git
cd Babel-Front
npm install
```

## Variables d'environnement

Aucune variable n'est définie pour l'instant. Angular ne lit pas de fichier `.env` : l'adresse de l'API se configurera dans `src/environments/environment.ts`, à créer avec le code. Tout ce qui part dans le navigateur est public.

| Paramètre    | Rôle                                                           |
| ------------ | -------------------------------------------------------------- |
| URL de l'API | Adresse de base du back (racine de `/api/v1` et `/api/v1/app`) |

Ne jamais committer de secret ni de jeton (`.env` est ignoré par Git).

## Lancer le projet

```bash
npm start
```

Le serveur de développement répond sur http://localhost:4200. Pour un build de production : `npm run build` (résultat dans `dist/babel-front/browser`, application sans rendu serveur).

## Lancer les tests

```bash
npm test
```

Les tests unitaires utilisent Vitest via `ng test`.

## Limites connues

- Squelette seulement : aucun écran ni appel d'API n'est écrit à ce jour.
- L'URL de l'API n'est pas encore configurée dans le code.
- L'authentification suivra le contrat : jetons Bearer (pas de cookies de session) ; l'OAuth n'est pas prévu pour l'instant.

## Organisation Git

Branches `feature/…`, `fix/…`, `docs/…` ; commits et titres de PR en Conventional Commits (`feat:`, `fix:`, `docs:`…) ; jamais de push direct sur `main`.
