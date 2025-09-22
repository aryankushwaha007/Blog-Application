$ErrorActionPreference = 'Stop'

Write-Host '==> Installing server deps'
Push-Location server
npm install
Pop-Location

Write-Host '==> Installing client deps'
Push-Location client
npm install
Pop-Location

Write-Host '==> Seeding database (idempotent)'
Push-Location server
npm run seed
Pop-Location

Write-Host '==> Starting backend and frontend'
npx concurrently -k -n server,client -c green,blue "npm --prefix server run dev" "npm --prefix client start"


