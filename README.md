# OralVis Healthcare – Full Stack Demo

Basic web app with role-based auth (Technician uploads scans → Dentist views scans), Cloudinary image storage,
SQLite data, and per-scan PDF report.

## Tech
- Backend: Node.js (Express), SQLite (better-sqlite3), JWT, Cloudinary, multer, PDFKit
- Frontend: React (Vite), axios, react-router

## Local Setup (VS Code)
1) Open the folder `OralVis_Healthcare_App` in VS Code.
2) Backend:
   ```bash
   cd backend
   cp .env.example .env   # set values
   npm install
   npm run seed
   npm run dev
   ```
3) Frontend (new terminal):
   ```bash
   cd frontend
   npm install
   # set API URL if backend not on localhost:
   # echo "VITE_API_URL=http://localhost:4000" > .env
   npm run dev
   ```
4) Login:
   - Technician: tech@oralvis.com / Tech@123
   - Dentist: dentist@oralvis.com / Dent@123

## Deploy
- **Backend (Render):**
  - Create a Web Service from the `backend` folder.
  - Build Command: `npm install && npm run seed`
  - Start Command: `npm start`
  - Add Environment Variables from `.env.example` (Cloudinary + JWT + CORS_ORIGIN set to your frontend domain).
  - Add a persistent disk (optional) and set `DATABASE_PATH` (e.g., `/var/data/oralvis.sqlite`).

- **Frontend (Vercel/Netlify):**
  - VITE_API_URL must point to your backend URL.
  - Build Command: `npm run build`
  - Output Dir: `dist`

## Notes
- Only Technician can access `/upload` route; only Dentist can access `/viewer` route.
- Images are uploaded to Cloudinary via the backend; DB stores the secure URL and metadata.
- PDF report streams inline and embeds the scan image.
