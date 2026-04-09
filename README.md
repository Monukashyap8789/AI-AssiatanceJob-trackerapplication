# AI-Assisted Job Application Tracker

Production-ready full-stack job application tracker with AI-powered parsing and resume support.

## Tech Stack

- Frontend: React + TypeScript + Tailwind CSS + Vite + React Query
- Backend: Node.js + Express + TypeScript
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- AI: OpenAI API with structured JSON validation (Zod)

## Features

- JWT auth with register/login/me endpoints
- Protected frontend routes and backend middleware
- Persistent login using localStorage token
- Kanban board with drag-and-drop:
  - Applied
  - Phone Screen
  - Interview
  - Offer
  - Rejected
- Full CRUD application management
- AI job description parser:
  - company
  - role
  - required skills
  - nice-to-have skills
  - seniority
  - location
- AI resume bullet suggestions (3 to 5) with copy buttons
- Loading, error, and empty states across the UI

## Repository Structure

- frontend: React app
- backend: Express API

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
cd ../frontend
npm install
```

### 2. Configure environment variables

Copy examples and fill real values:

- backend/.env from backend/.env.example
- frontend/.env from frontend/.env.example

You can also use the root .env.example as a combined reference.

### 3. Run development servers

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

Frontend default URL: http://localhost:5173

Backend default URL: http://localhost:4000

## Build for Production

Backend:

```bash
cd backend
npm run build
npm start
```

Frontend:

```bash
cd frontend
npm run build
npm run preview
```

## Environment Variables

### Backend

- PORT: API port (default 4000)
- MONGODB_URI: MongoDB connection string
- JWT_SECRET: JWT signing secret (32+ chars)
- OPENAI_API_KEY: OpenAI API key
- CLIENT_URL: Allowed CORS origin for frontend

### Frontend

- VITE_API_URL: Backend API URL, for example http://localhost:4000/api

## API Overview

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/applications
- POST /api/applications
- PUT /api/applications/:id
- PATCH /api/applications/:id/status
- DELETE /api/applications/:id
- POST /api/ai/parse-job-description
- POST /api/ai/resume-suggestions

## Architecture Decisions

- Service-layer AI logic:
  - OpenAI calls are isolated in backend/src/services/aiService.ts
  - Routes/controllers remain thin and testable
- Validation:
  - Zod request validation on backend inputs
  - Zod parsing for AI JSON response shape safety
- Security:
  - bcrypt password hashing
  - JWT auth with middleware-based route protection
  - scoped queries by authenticated user id
- State management:
  - React Query handles async cache, mutations, invalidation, and optimistic status updates
- Reliability:
  - explicit loading/error/empty UI states
  - guarded modal/actions and defensive parsing on AI responses

## Deployment Notes

- Deploy backend and frontend separately (Render/Railway/Fly + Vercel/Netlify).
- Set frontend VITE_API_URL to deployed backend /api URL.
- Set backend CLIENT_URL to deployed frontend origin.
- Use managed MongoDB (Atlas) and secure environment variable storage.

## Git Hygiene

Suggested commit sequence:

1. chore: scaffold frontend and backend projects
2. feat: implement backend auth, applications, and AI services
3. feat: build frontend auth, kanban board, and AI workflows
4. docs: add env examples and architecture-focused README
