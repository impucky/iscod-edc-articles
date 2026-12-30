# Étude de cas API des articles

## Pré-requis
- Node.js `>=20.19.0`
- Docker Engine ou MongoDB Community Server 

## Installation
```bash
git clone https://github.com/impucky/iscod-edc-articles.git
cd iscod-edc-articles
cp .env.dist .env
npm install
npm run db:up # Ignorer si MongoDB est déjà lancé en local
npm run db:seed
npm run dev
```
L'application est disponible sur `localhost:3000/`

Deux comptes `admin@test.com` et `user@test.com` sont déjà créés avec leur rôle respectif et le mot de passe `12345678`

## 1. Diagramme UML de la base de données
![database schema](docs/database.svg)