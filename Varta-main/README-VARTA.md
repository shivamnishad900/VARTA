# VARTA – redesigned video calling app

This archive contains a dark-theme UI redesign of the existing Zoom-main React application. It keeps the existing AuthContext, API calls, Socket.IO/WebRTC meeting component and backend.

## Run locally

1. Extract this ZIP.
2. Open `Zoom-main` in VS Code.
3. Terminal 1: `cd frontend` then `npm install` then `npm start`.
4. Terminal 2: `cd backend` then `npm install` then `npm run dev`.
5. Open `http://localhost:3000`.

The frontend API base URL is controlled by `frontend/src/environment.js`. The supplied source sets `IS_PROD = true` (deployed API). Set it to `false` only after configuring your local backend. The backend now reads `MONGO_URI` from `backend/.env`; copy `.env.example` to `.env` and add your own rotated MongoDB Atlas URI before starting it.

## Important

- Existing business logic and backend files are retained.
- The route `/home` is corrected in `App.js`.
- The login/register form still calls `handleLogin` and `handleRegister` from `AuthContext`.
- Meeting history still calls `getHistoryOfUser`; joining a meeting still calls `addToUserHistory` and navigates to the existing meeting route.
- The meeting page logic in `VideoMeet.jsx` is unchanged; only its CSS module is restyled.
- Do not run `npm audit fix --force` blindly; it can introduce breaking dependency upgrades.
- The original hardcoded MongoDB URI has been removed from `app.js`. Rotate those original database credentials, create `backend/.env` from `.env.example`, and keep `.env` private (it is gitignored).
