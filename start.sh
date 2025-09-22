#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "==> Installing server deps"
cd "$ROOT_DIR/server"
npm install

echo "==> Installing client deps"
cd "$ROOT_DIR/client"
npm install

echo "==> Seeding database (idempotent)"
cd "$ROOT_DIR/server"
npm run seed || true

echo "==> Starting backend and frontend"
cd "$ROOT_DIR"
npx concurrently -k -n server,client -c green,blue "npm --prefix server run dev" "npm --prefix client start"



