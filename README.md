<h1 align="center">🚀 ShodhCode</h1>

<p align="center">
  <strong>Discover coding problems. Organize your practice. Track your progress.</strong>
</p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-087EA4?style=flat-square&logo=react&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-Backend-339933?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="Express" src="https://img.shields.io/badge/Express-API-222222?style=flat-square&logo=express&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Database-116149?style=flat-square&logo=mongodb&logoColor=white">
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Deployment-2496ED?style=flat-square&logo=docker&logoColor=white">
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#project-structure">Project Structure</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#environment-variables">Environment Variables</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

## About ShodhCode

ShodhCode is a full-stack application for organizing competitive programming practice. It gives you one place to manage problems from platforms like LeetCode, Codeforces, and GeeksforGeeks, choose what to practice next, and track what you've solved.

## Features

| Feature | What you can do |
| --- | --- |
| 🔎 **Discover problems** | Find practice problems by topic and difficulty. |
| 📚 **Organize practice** | Save and categorize problems you want to solve or revisit. |
| 📈 **Track progress** | Keep track of your solved problems as you practice. |

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 |
| Backend | Node.js and Express |
| Database | MongoDB and Mongoose |
| Authentication | JWT |
| Container deployment | Docker Compose and Nginx |

## Project Structure

```text
shodhcode/
├── backend/                  # Node.js + Express API
│   ├── src/
│   │   ├── config/           # Database connection
│   │   ├── controllers/      # Route handlers
│   │   ├── middlewares/      # Authentication, validation, and errors
│   │   ├── models/           # Mongoose schemas
│   │   └── routes/           # Express routers
│   ├── scripts/
│   │   └── seed.js           # Database seeder
│   ├── .env                  # Local secrets (do not commit)
│   ├── .env.example          # Environment variable template
│   ├── Dockerfile
│   └── package.json
├── frontend/                 # React 18 single-page application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   └── services/
│   ├── .env.development      # Development API URL
│   ├── .env.production       # Production API URL
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
└── docker-compose.yml        # Full-stack Docker deployment
```

## Quick Start

You’ll need **Node.js**, **npm**, and a **MongoDB connection string**. Open two terminals at the project root so the backend and frontend can run together.

### 1. Start the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` inside `backend/`. Set `MONGO_URI` and `JWT_SECRET`, and set `CORS_ORIGIN` to `http://localhost:3000` for local development.

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default.

To add sample problems and an admin user, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env` and run this optional command from the `backend/` directory in a separate terminal.

```bash
npm run seed
```

### 2. Start the frontend

In your second terminal, run the following from the project root.

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). If you change the backend port, update the API URL in `frontend/.env.development`.

## Environment Variables

### Backend

Set these variables in `backend/.env` for local development or in your backend host’s environment settings for production.

| Variable | Purpose |
| --- | --- |
| `MONGO_URI` | MongoDB connection string, such as a MongoDB Atlas URI |
| `JWT_SECRET` | Secret key used to sign JWTs |
| `PORT` | API port, defaults to `5000` |
| `NODE_ENV` | `development` or `production` |
| `CORS_ORIGIN` | Frontend origin allowed to call the API |
| `ADMIN_EMAIL` | Admin email used by the optional seed script |
| `ADMIN_PASSWORD` | Admin password used by the optional seed script |

> [!IMPORTANT]
> Keep `backend/.env` out of Git. Use `backend/.env.example` to share the required variable names.

### Frontend

| Variable | Purpose |
| --- | --- |
| `REACT_APP_API_URL` | Full API base URL, including `/api` |

Use `frontend/.env.development` for the local API URL and `frontend/.env.production` or your hosting provider’s build settings for the production API URL.

```dotenv
REACT_APP_API_URL=https://api.example.com/api
```

Replace `api.example.com` with your deployed backend host. Rebuild the frontend whenever you change this value.

## Deployment

### Docker Compose

Configure `backend/.env`, then run this command from the project root.

```bash
docker compose up --build -d
```

| Service | Default URL |
| --- | --- |
| Frontend | [http://localhost:80](http://localhost:80) |
| Backend | [http://localhost:5000](http://localhost:5000) |

Set `CORS_ORIGIN` to the origin you use to open the Docker frontend. To pass a production API URL at build time, build the frontend with the argument below and then start the services.

```bash
docker compose build --build-arg REACT_APP_API_URL=https://api.example.com/api frontend
docker compose up -d
```

### Managed Hosting

| Setting | Backend (Render or Railway) | Frontend (Vercel or Netlify) |
| --- | --- | --- |
| Root directory | `backend/` | `frontend/` |
| Build command | `npm install` | `npm run build` |
| Start command | `npm start` | — |
| Output directory | — | `build/` |

1. Deploy the backend with the environment variables from `backend/.env`.
2. Set the frontend’s `REACT_APP_API_URL` to the deployed backend URL ending in `/api`.
3. Deploy the frontend and copy its production origin, such as `https://shodhcode.example.com`.
4. Set the backend’s `CORS_ORIGIN` to that origin and redeploy the backend.

For Fly.io, use `backend/Dockerfile` and configure the same backend environment variables.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| Backend cannot connect to MongoDB | Confirm that `MONGO_URI` is correct and the database allows connections from your machine or deployment host. |
| Browser shows a CORS error | Match `CORS_ORIGIN` to the frontend’s scheme, host, and port. Restart or redeploy the backend after changing it. |
| Frontend calls the wrong API URL | Check `REACT_APP_API_URL` and make sure it ends in `/api`. Restart the local frontend or rebuild the production deployment. |
| A local port is already in use | Stop the process using the port or choose a different port and update the corresponding API URL or CORS setting. |
