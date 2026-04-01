# Full Authentication & Authorization System (Django + PostgreSQL + React + Tailwind)

This repository includes two folders as requested:

- `backend/` → Django REST API with JWT authentication, role-based authorization, PostgreSQL.
- `frontend/` → React (Vite) + TailwindCSS app with protected routes and role-aware UI.

## Features

- Custom user model with roles: `ADMIN`, `MANAGER`, `USER`
- JWT login/refresh/logout with token blacklisting
- Registration and profile APIs
- Role-protected endpoints
- React auth context with route guards
- Tailwind-based UI screens for login, register, dashboard, users, admin

## Project Structure

```
backend/
frontend/
```

---

## Backend Setup (`backend/`)

### 1) Create env file

```bash
cd backend
cp .env.example .env
```

### 2) Install dependencies

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 3) Ensure PostgreSQL database exists

Use values from `.env`:

- `DB_NAME=auth_db`
- `DB_USER=postgres`
- `DB_PASSWORD=postgres`
- `DB_HOST=localhost`
- `DB_PORT=5432`

### 4) Run migrations and server

```bash
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API base URL: `http://localhost:8000/api/auth/`

---

## Frontend Setup (`frontend/`)

### 1) Install dependencies

```bash
cd frontend
npm install
```

### 2) Optional frontend env

Create `.env` in `frontend/` if needed:

```env
VITE_API_URL=http://localhost:8000/api/auth
```

### 3) Run dev server

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

---

## API Endpoints

- `POST /api/auth/register/`
- `POST /api/auth/login/`
- `POST /api/auth/refresh/`
- `POST /api/auth/logout/`
- `GET/PATCH /api/auth/profile/`
- `GET /api/auth/users/` (MANAGER/ADMIN)
- `GET /api/auth/admin-dashboard/` (ADMIN)
- `PATCH /api/auth/users/<id>/role/` (ADMIN)

## Notes

- This is production-style starter architecture with clear separation between authentication and authorization concerns.
- You can extend this with email verification, forgot-password flow, audit logs, and stricter security hardening.
