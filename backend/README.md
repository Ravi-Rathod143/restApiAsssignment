# Backend - Scalable Notes App (Express + MongoDB)

## Quick start

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. `cd backend`
3. `npm install`
4. `npm run dev` (requires nodemon) or `npm start`

APIs are versioned under `/api/v1/`.
- Auth: `/api/v1/auth/register`, `/api/v1/auth/login`
- Tasks: `/api/v1/tasks` (protected)
