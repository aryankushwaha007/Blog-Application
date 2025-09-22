# BlogApp (MERN)

A modern blog platform with authentication, blog CRUD, pagination, and responsive UI built with React + Vite + Tailwind on the frontend, and Node.js + Express + MongoDB on the backend. JWT is used for auth. Includes Docker and one-command local start scripts.

## Features
- Email/password signup & login (JWT)
- Create, read, update, delete blogs (author-only for edit/delete)
- Public blog list with pagination and search
- Slugged blog detail routes `/blogs/:slug`
- Optional featured image per blog
- Responsive, modern UI with Tailwind (Typography plugin)

## Monorepo Structure
- `client/` React + Vite + Tailwind UI
- `server/` Express API with MongoDB via Mongoose
- `deployment/` Docker Compose for local (client, server, Mongo)

## Requirements
- Node.js >= 18
- MongoDB (local or Atlas)

## Quick Start (without Docker)
1. Backend
   - `cd server`
   - Create `.env`:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/blogapp
     JWT_SECRET=change-this-in-dev-please-32chars-min
     JWT_EXPIRE=7d
     ```
   - `npm install`
   - Seed demo data (optional): `npm run seed`
   - `npm run dev`

2. Frontend
   - `cd client`
   - Create `.env`:
     ```env
     VITE_API_URL=http://localhost:5000/api
     ```
   - `npm install`
   - `npm start`

Open `http://localhost:3000`.

## One-command start (Windows)
- PowerShell: `./start.ps1`
  - Installs deps, seeds demo data, runs both servers concurrently.

## Docker (optional)
- `cd deployment`
- `docker compose up --build`
- Web: `http://localhost:3000`
- API: `http://localhost:5000/api/health`

## API Overview
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET/PUT /api/auth/profile`
- Blogs: `GET /api/blogs?page=1&limit=10&q=`, `GET /api/blogs/:idOrSlug`, `POST /api/blogs`, `PUT /api/blogs/:idOrSlug`, `DELETE /api/blogs/:idOrSlug`

## Environment Variables
Server `.env`
- `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRE`

Client `.env`
- `VITE_API_URL`

## Scripts
- Server: `npm run dev`, `npm start`, `npm run seed`, `npm run lint`
- Client: `npm start`, `npm run build`, `npm run preview`, `npm run lint`

## Deployment
- Backend: Railway/Render
  - Set `MONGODB_URI`, `JWT_SECRET`, `PORT`
  - Start: `node server.js`
- Frontend: Vercel
  - Build: `npm run build`
  - Output: `dist`
  - Env: `VITE_API_URL=https://your-backend-domain/api`

## Demo Credentials
- Email: `demo@blogapp.dev`
- Password: `Password123!`

## Notes
- Ensure Mongo is running locally or use an Atlas URI.
- If indexes change, server will sync them on startup.

## License
MIT

