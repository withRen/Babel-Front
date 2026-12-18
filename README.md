# Babel Front

Interface web de la bibliothèque **Babel** (projet BUT MMI 3, ressource R5.05), construite avec Angular et Tailwind CSS.
Elle consomme l'API du back [laravel-babel](https://github.com/withRen/laravel-babel) (contrat `docs/openapi.yaml`, jetons Bearer Sanctum, routes `/api/v1` et `/api/v1/app`).

> **État du dépôt (18/12/2026)** : le projet Angular n'est pas encore importé ici. Les sections ci-dessous décrivent la cible ; les commandes sont celles du squelette `frontend/` du dépôt laravel-babel et seront à revérifier dès que le code arrive.

## Prérequis

- Node.js ≥ 22 (LTS) et npm 10 (`packageManager` du squelette : npm@10.9.9)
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

Aucune variable n'est définie pour l'instant. Angular ne lit pas de fichier `.env` : l'adresse de l'API se configurera dans les fichiers `environment` du projet, à créer avec le code.

| Paramètre | Rôle |
| --- | --- |
| URL de l'API | Adresse de base du back (racine de `/api/v1` et `/api/v1/app`) |

Ne jamais committer de secret ni de jeton (`.env` est ignoré par Git).

## Lancer le projet

```bash
npm start
```

Le serveur de développement répond sur http://localhost:4200. Pour un build de production : `npm run build` (résultat dans `dist/`).

## Lancer les tests

```bash
npm test
```

Les tests unitaires utilisent Vitest via `ng test`.

## Limites connues

- Dépôt encore vide de code Angular : rien n'est lançable tant que le squelette n'est pas importé.
- Aucun écran ni appel d'API n'est écrit à ce jour.
- L'authentification suivra le contrat : jetons Bearer (pas de cookies de session) ; l'OAuth n'est pas prévu pour l'instant.
- Variables d'environnement et URL de l'API à fixer avec le premier commit de code.

## Organisation Git

Branches `feature/…`, `fix/…`, `docs/…` ; commits et titres de PR en Conventional Commits (`feat:`, `fix:`, `docs:`…) ; jamais de push direct sur `main`.
