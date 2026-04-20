# Movie Ticket App: Database + Deployment Guide

## 1. Create MongoDB database

1. Create a free MongoDB Atlas cluster.
2. Create a database user.
3. Add your IP (or use 0.0.0.0/0 during setup).
4. Copy the connection string and replace placeholders.

## 2. Configure backend env

Create `backend/.env` from `backend/.env.example` and set:

- `MONGO_URI`
- `SESSION_SECRET`
- `FRONTEND_ORIGIN`
- `NODE_ENV`
- `PORT` (optional)

## 3. Configure frontend env

Create `frontend/.env` from `frontend/.env.example`:

- `REACT_APP_API_BASE_URL` (backend URL)

## 4. Run locally

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## 5. Deploy (Render + Vercel)

### Backend on Render (Web Service)

1. Push project to GitHub.
2. In Render, create a new Web Service using `backend` as root directory.
3. Build command: `npm install`
4. Start command: `npm start`
5. Set env vars in Render:
   - `MONGO_URI`
   - `SESSION_SECRET`
   - `FRONTEND_ORIGIN` (your frontend production URL)
   - `NODE_ENV=production`

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set root directory to `frontend`.
3. Set env var:
   - `REACT_APP_API_BASE_URL` to your Render backend URL
4. Deploy.
5. If Vercel asks for routing, use the included `frontend/vercel.json` rewrite so refreshes work on deep links.

## 6. Important for login session cookies

When frontend and backend are on different domains, backend uses secure cookies in production.
Make sure:

- Frontend calls backend with `credentials: 'include'` (already implemented).
- Backend CORS `FRONTEND_ORIGIN` matches your frontend domain exactly.
- Backend runs with `NODE_ENV=production`.
- Backend `FRONTEND_ORIGIN` must match your Vercel domain exactly, for example `https://movie-ticket-booking-system.vercel.app`.
