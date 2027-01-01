MyPortfolio V2

This repository now includes a React frontend and an Express backend using PostgreSQL for data handling.

## Architecture
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL (replacing MongoDB)

## Features
- Dynamic project list loaded from PostgreSQL
- Contact form that saves messages to the database
- Modern responsive React UI
- Backend API with `/api/projects` and `/api/contact`

## Setup
1. Copy environment variables:
   - `cp server/.env.example server/.env`
2. Install dependencies:
   - `npm install`
   - `npm install --prefix client`
3. Start development servers:
   - `npm run dev`

## Production build
1. Build the frontend:
   - `npm run build`
2. Start the backend:
   - `npm start`

## PostgreSQL
- The backend reads `DATABASE_URL` from `server/.env`
- Default example: `postgresql://postgres:password@localhost:5432/myportfolio`
- The backend creates `contacts` and `projects` tables automatically on startup

## API Endpoints
- `GET /api/projects`
- `POST /api/contact`

## Notes
- The legacy static site remains in the project root as version 1.
- Version 2 is implemented in `client/` + `server/`.
