# AI-Powered Resume Feedback Tool (MERN + Gemini AI)

An intelligent resume analyzer that extracts text from PDF resumes and provides AI-powered feedback using Google Gemini API.

## Features

- PDF resume upload and text extraction
- Gemini AI-powered analysis
- ATS score calculation
- Strengths and weaknesses identification
- Actionable improvements
- Recommended roles based on resume content

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express + MongoDB
- **AI:** Google Gemini API
- **Deployment:** Vercel (Frontend) + Render (Backend)

## Local Setup

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- Google Gemini API Key

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in `backend/`:

```env
MONGO_URI=mongodb://localhost:27017/resume-feedback
GEMINI_API_KEY=YOUR_GOOGLE_API_KEY
GEMINI_PROJECT_ID=YOUR_PROJECT_ID
GEMINI_LOCATION=us-central1
GEMINI_MODEL=gemini-1.0
PORT=7000
```

Run backend:

```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file in `frontend/`:

```env
VITE_API_BASE_URL=http://localhost:7000
```

Run frontend:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Deployment

### Frontend on Vercel

**Deployed URL:** https://frontend-dun-xi-93.vercel.app

The frontend is already deployed on Vercel. To redeploy:

```bash
cd frontend
npx vercel --prod
```

### Backend on Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New Service**
3. Select **Web Service**
4. Connect your GitHub repository (`https://github.com/raghujayanna/resume-analyzer`)
5. Configure:
   - **Name:** `resume-feedback-backend`
   - **Environment:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Root Directory:** `/`
6. Add environment variables:
   - `MONGO_URI` - your MongoDB connection string
   - `GEMINI_API_KEY` - your Google API key
   - `GEMINI_PROJECT_ID` - your project ID
   - `GEMINI_LOCATION` - `us-central1`
   - `GEMINI_MODEL` - `gemini-1.0`
7. Deploy

Once backend is live, update the frontend environment variable `VITE_API_BASE_URL` on Vercel to point to your Render backend URL.

## Project Structure

```
.
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── main.jsx
│   ├── vercel.json
│   └── package.json
└── render.yaml
```

## Notes

- This project uses Gemini AI via Google Generative Language API REST endpoint.
- Ensure MongoDB is accessible from your deployment environment.
- Verify CORS settings in the backend for frontend domain access.

## License

MIT
