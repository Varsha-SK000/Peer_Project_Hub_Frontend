# Peer Project Hub — Client (Vite + React)

Quick start

1. Copy `.env.example` to `.env` and update `VITE_API_BASE_URL` (e.g. `http://localhost:5000/api`) and Firebase config values.

2. Install dependencies and run dev server:

```powershell
cd client
npm install
npm run dev
```

Notes
- This starter uses `localStorage` key `idToken` to store Firebase ID tokens after login.
- The server expects `Authorization: Bearer <idToken>` for protected endpoints.

Next steps
- Add Signup page and Firebase sign-up flow.
- Add profile pages, favorites, ratings, and pagination.
- Harden auth by integrating Firebase Admin on the server with a service account.
