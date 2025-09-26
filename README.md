# Scalable Notes App - Fullstack Assignment

This repository contains a minimal but complete implementation of the assignment:
- Backend: Node.js + Express + MongoDB (Mongoose). JWT authentication, role-based access (user/admin), tasks CRUD.
- Frontend: Vite + React simple UI for register/login and tasks CRUD.

## Structure
- backend/  -> Express app
- frontend/ -> Vite React app

## How to run (simple)
1. Backend:
   - copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` and `JWT_SECRET`.
   - `cd backend` → `npm install` → `npm run dev`
2. Frontend:
   - `cd frontend` → `npm install` → `npm run dev`
3. Use Postman / Thunder Client to test endpoints; a Postman collection is included at `backend/postman_collection.json`.
