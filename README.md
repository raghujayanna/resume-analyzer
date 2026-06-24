# Resume Feedback Tool

AI-powered Resume Feedback Tool built with the MERN stack and Gemini AI.

## Features

- Resume upload and text input
- Gemini AI-powered analysis
- ATS score generation
- Strengths and weaknesses detection
- Personalized improvement suggestions
- MongoDB storage for analysis history

## Setup

1. Install dependencies

   ```bash
   npm install
   ```

2. Create environment files

   - `backend/.env`
   - `frontend/.env`

3. Example backend `.env`

   ```env
   MONGO_URI=mongodb://localhost:27017/resume-feedback
   PORT=7000
   GEMINI_API_KEY=YOUR_GOOGLE_API_KEY
   GEMINI_PROJECT_ID=YOUR_PROJECT_ID
   GEMINI_LOCATION=us-central1
   GEMINI_MODEL=gemini-1.0
   ```

4. Example frontend `.env`

   ```env
   VITE_API_BASE_URL=http://localhost:7000
   ```

5. Run the app

   ```bash
   npm run dev
   ```

6. Open the client

   Visit `http://localhost:5173`

## Deployment

### Backend on Render

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables:
  - `MONGO_URI`
  - `GEMINI_API_KEY`
  - `GEMINI_PROJECT_ID`
  - `GEMINI_LOCATION`
  - `GEMINI_MODEL`

### Frontend on Vercel

- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable:
  - `VITE_API_BASE_URL` set to your Render backend URL

## Notes

- This project uses Gemini AI via Google Vertex AI REST endpoint.
- Ensure the frontend can reach the Render backend URL.
