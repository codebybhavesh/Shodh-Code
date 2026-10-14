# ShodhCode — Deployment Guide

## Project Structure

```
shodhcode/
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── config/           # DB connection
│   │   ├── controllers/      # Route handlers
│   │   ├── middlewares/      # Auth, error, validate
│   │   ├── models/           # Mongoose schemas
│   │   └── routes/           # Express routers
│   ├── scripts/
│   │   └── seed.js           # Database seeder
│   ├── .env                  # Environment variables (DO NOT COMMIT)
│   ├── .env.example          # Template
│   ├── Dockerfile
│   └── package.json
├── frontend/                 # React 18 SPA
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   └── services/
│   ├── .env.development      # Dev API URL
│   ├── .env.production       # Prod API URL (update before deploy)
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml        # Full-stack Docker deployment
```

---

## Quick Start (Local Dev)

### Backend
```bash
cd backend
npm install
# Edit .env with your values
npm run dev        # runs on :5000
npm run seed       # optional: seed sample problems & admin user
```

### Frontend
```bash
cd frontend
npm install
npm start          # runs on :3000
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `PORT` | API port (default: 5000) |
| `NODE_ENV` | `development` or `production` |
| `CORS_ORIGIN` | Frontend URL allowed by CORS |
| `ADMIN_EMAIL` | Admin user email for seeder |
| `ADMIN_PASSWORD` | Admin user password for seeder |

### Frontend (`frontend/.env.production`)
| Variable | Description |
|---|---|
| `REACT_APP_API_URL` | Full URL of the backend API (e.g. `https://api.yourdomain.com/api`) |

---

## Docker Deployment

### Build & run both services
```bash
docker-compose up --build -d
```

- Frontend → `http://localhost:80`
- Backend  → `http://localhost:5000`

### Pass production API URL at build time
```bash
docker-compose build \
  --build-arg REACT_APP_API_URL=https://api.yourdomain.com/api \
  frontend
```

---

## Render / Railway / Fly.io (no Docker)

### Backend
1. Set root directory to `backend/`
2. Build command: `npm install`
3. Start command: `npm start`
4. Add all env vars from `backend/.env`

### Frontend (Vercel / Netlify)
1. Set root directory to `frontend/`
2. Build command: `npm run build`
3. Output directory: `build`
4. Add env var: `REACT_APP_API_URL=https://<your-backend>.com/api`

> **Important:** After deploying the backend, update `CORS_ORIGIN` in the backend `.env` to your frontend's production URL, then redeploy the backend.
