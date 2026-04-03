<<<<<<< HEAD
# Finance Dashboard (Fullstack)

## Repository Layout

```
finance-dashboard/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   ├── .env
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
└── README.md
```

## Backend Setup

1. Start MongoDB service first (e.g. `mongod` or system service `net start MongoDB`).
2. `cd backend`
3. `npm install`
4. create `.env` with:
   - `PORT=5001`
   - `MONGO_URI=mongodb://127.0.0.1:27017/finance`
   - `JWT_SECRET=secret123`
5. `npm start` (production) or `npm run dev` (development with nodemon)

> If you get `Operation users.findOne() buffering timed out`, MongoDB is not connected or not running.

## Frontend Setup

1. `cd frontend`
2. `npm install`
3. `npm run dev`
4. Visit `http://localhost:3001` (or the port shown in terminal)

## Current Running Ports

- Backend API: `http://localhost:5001`
- Frontend App: `http://localhost:3001`

## Notes

- Backend APIs:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/dashboard/summary`
  - `GET /api/transactions`
  - `POST /api/transactions`

- Frontend routes:
  - `/` (Login)
  - `/dashboard`

## Features Added

- JWT auth and role-based security with refresh token endpoint
- Register & login in React interface
- Dashboard analytics: income, expense, balance
- Transaction CRUD: create, update, delete, list
- Axios interceptor with automatic token refresh on 401
- Loader component + styled card-based UI + image header
- Route guards: public vs protected routes

## Environment & Security Caution

- Never commit `.env` to Git. Add to `.gitignore`.
- Use strong secrets in `JWT_SECRET` and database passwords.
- In production, use HTTPS and stronger session management.
- Add proper input validation and rate limiting before deploying.
=======
# Assessment
Finance Dashboard Backend &amp; Frontend with role-based access control, transaction management, and real-time analytics APIs.
>>>>>>> 348f27b4b1653f44c6d877ddc880dcd49ddf5b83
