# Deployment Guide - Resume Analyzer MERN App

## ✅ Completed

### Frontend - Vercel
**Status:** ✅ DEPLOYED  
**URL:** https://frontend-dun-xi-93.vercel.app  
**Project:** raghu9741s-projects/frontend

The React frontend with Vite and Tailwind CSS is now live on Vercel.

---

## ⚠️ In Progress - Backend Deployment

### Option 1: Manual Render Dashboard Deployment (Recommended)

1. **Create Render Service:**
   - Go to https://dashboard.render.com
   - Click **New +** → **Web Service**
   - Select **Connect a repository** and choose `resume-analyzer`

2. **Configure Service:**
   - **Name:** `resume-feedback-backend`
   - **Branch:** `main`
   - **Runtime:** Node
   - **Build Command:** `cd backend && npm install`
   - **Start Command:** `cd backend && npm start`
   - **Plan:** Free or Paid

3. **Add Environment Variables:**
   In the Render dashboard, add these under **Environment**:
   ```
   MONGO_URI=<your-mongodb-connection-string>
   GEMINI_API_KEY=<your-google-gemini-api-key>
   GEMINI_PROJECT_ID=<your-google-project-id>
   GEMINI_LOCATION=us-central1
   GEMINI_MODEL=gemini-1.0
   PORT=7000
   ```

4. **Deploy:**
   - Click **Create Web Service**
   - Render will automatically build and deploy
   - Once live, note the backend URL (e.g., `https://resume-feedback-backend.onrender.com`)

### Option 2: GitHub Actions Auto-Deploy (After Creating Service)

1. **Create Render API Key:**
   - Go to https://dashboard.render.com/u/settings?add-api-key
   - Copy the API key

2. **Create Service via Render Dashboard First** (same as Option 1, steps 1-3)

3. **Get Service ID:**
   - From Render dashboard, copy your service's ID from the URL

4. **Add GitHub Secrets:**
   - Go to your GitHub repo settings → **Secrets and variables** → **Actions**
   - Add:
     - `RENDER_API_KEY` = (your API key)
     - `RENDER_SERVICE_ID` = (your service ID)

5. **Enable Auto-Deploy:**
   - Push changes to `backend/` or `render.yaml`
   - GitHub Actions will automatically trigger Render deployment

---

## 🔗 Final Configuration Steps

### Connect Frontend to Backend

After backend is deployed:

1. **Get Backend URL** from Render dashboard (e.g., `https://resume-feedback-backend.onrender.com`)

2. **Update Frontend Env Var on Vercel:**
   - Go to Vercel project settings
   - Add environment variable: `VITE_API_BASE_URL=<your-backend-url>`
   - Redeploy frontend: `vercel --prod`

---

## 📋 Checklist

- [x] Frontend deployed on Vercel
- [ ] Create Render backend service
- [ ] Add MongoDB connection string
- [ ] Add Gemini API credentials
- [ ] Get backend live URL
- [ ] Update frontend `VITE_API_BASE_URL`
- [ ] Test resume upload end-to-end

---

## 🔑 Required Credentials

### MongoDB
- Connection string format: `mongodb+srv://username:password@cluster.mongodb.net/resume-feedback`
- Get from: https://www.mongodb.com/cloud/atlas (free tier available)

### Google Gemini API
- API Key from: https://console.cloud.google.com/
- Create a new GCP project
- Enable Generative Language API
- Create API key credentials

---

## 📞 Troubleshooting

**Frontend can't reach backend:**
- Check `VITE_API_BASE_URL` environment variable on Vercel
- Verify backend is running on Render
- Check CORS settings in backend/server.js

**MongoDB connection fails:**
- Verify connection string format
- Check IP whitelist in MongoDB Atlas (add Render IP)
- Test locally: `mongosh "<connection-string>"`

**Gemini API errors:**
- Verify API key is correct
- Check quota in GCP console
- Ensure Generative Language API is enabled

---

## 📚 Repository

- **GitHub:** https://github.com/raghujayanna/resume-analyzer
- **Frontend Code:** `/frontend`
- **Backend Code:** `/backend`
- **Deployment Config:** `render.yaml`, `frontend/vercel.json`
