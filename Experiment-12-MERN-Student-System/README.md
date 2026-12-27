# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

## Aim
Build a Student Management System using React (Vite), Express, and MongoDB, containerize the backend with Docker, and deploy on Render.

## Steps to Run Locally
**Backend:**
```bash
cd Experiment-12-MERN-Student-System/backend
npm install
cp .env.example .env
npm start
```
**Frontend:**
```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
cp .env.example .env
npm run dev
```

## Deployment Setup (Docker + Render + MongoDB Atlas)

### Backend API (`backend/`)
- **Docker Build:**
  ```bash
  cd Experiment-12-MERN-Student-System/backend
  docker build -t sms-backend .
  ```
- **Render Web Service (Docker):**
  - Root directory: `Experiment-12-MERN-Student-System/backend`
  - Environment variables:
    - `MONGODB_URI`: MongoDB Atlas connection string (`studentDB`)
    - `CLIENT_ORIGIN`: Deployed frontend URL (e.g. `https://<your-frontend>.onrender.com`)
  - Endpoints:
    - `GET /health` → `200 OK` (`{"status":"ok"}`)
    - `GET /api/students` → Fetch all students
    - `POST /api/students` → Create a student
    - `DELETE /api/students/:id` → Delete a student

### Frontend App (`frontend/`)
- **Production Build:**
  ```bash
  cd Experiment-12-MERN-Student-System/frontend
  npm install && npm run build
  ```
- **Render Static Site:**
  - Root directory: `Experiment-12-MERN-Student-System/frontend`
  - Build command: `npm install && npm run build`
  - Publish directory: `dist`
  - Environment variable:
    - `VITE_API_BASE_URL`: Deployed backend URL (e.g. `https://<your-backend>.onrender.com`)

After deploying on Render, save a screenshot of the live frontend app to `output/Experiment-12.png`.
