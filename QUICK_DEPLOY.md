# Quick Deployment Guide

## Deploy to Render.com (Recommended - Free Tier Available)

### Step 1: Prepare Your Repository
1. Push your code to GitHub
2. Make sure all files are committed

### Step 2: Deploy PostgreSQL Database
1. Go to https://render.com
2. Click "New +" → "PostgreSQL"
3. Name it: `cloud-luxury-db`
4. Select "Free" plan
5. Note the **Internal Database URL** (you'll need this)

### Step 3: Deploy Backend
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - **Name:** `cloud-luxury-backend`
   - **Environment:** `Node`
   - **Build Command:** `cd backend && npm install && npm run prisma:generate && npm run build`
   - **Start Command:** `cd backend && npm run prisma:migrate && npm start`
   - **Root Directory:** Leave empty (or set to root)

4. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=3000
   DATABASE_URL=<paste-internal-database-url-from-step-2>
   JWT_SECRET=<generate-random-32-char-string>
   JWT_REFRESH_SECRET=<generate-random-32-char-string>
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   CORS_ORIGIN=https://your-frontend-url.onrender.com
   LOG_LEVEL=info
   ```

5. Click "Create Web Service"

### Step 4: Deploy Frontend
1. Click "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure:
   - **Name:** `cloud-luxury-frontend`
   - **Build Command:** `cd frontend && npm install && npm run build`
   - **Publish Directory:** `frontend/dist`
   - **Root Directory:** Leave empty

4. Add Environment Variable:
   ```
   VITE_API_URL=https://cloud-luxury-backend.onrender.com/api
   ```

5. Click "Create Static Site"

### Step 5: Seed Database
1. Once backend is deployed, go to backend service
2. Click "Shell" tab
3. Run:
   ```bash
   cd backend
   npm run prisma:seed
   ```

### Step 6: Update CORS
1. Go to backend service → Environment
2. Update `CORS_ORIGIN` to your frontend URL
3. Save changes (will redeploy)

## Deploy to Railway (Alternative)

### Step 1: Deploy Database
1. Go to https://railway.app
2. Click "New Project" → "Database" → "PostgreSQL"
3. Note the connection string

### Step 2: Deploy Backend
1. Click "New" → "GitHub Repo"
2. Select your repository
3. Railway will auto-detect Node.js
4. Add environment variables (same as Render)
5. Set root directory to `backend` in settings

### Step 3: Deploy Frontend
1. Add new service → GitHub Repo
2. Select same repository
3. Set root directory to `frontend`
4. Add environment variable: `VITE_API_URL=<your-backend-url>`

## Quick Commands for JWT Secrets

Generate secure secrets:
```bash
# On Mac/Linux:
openssl rand -base64 32

# On Windows (PowerShell):
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

Or use: https://randomkeygen.com/ (use "CodeIgniter Encryption Keys")

## After Deployment

1. **Access your site:** Your frontend URL from Render/Railway
2. **Login with:**
   - Admin: `admin@cloudluxury.com` / `Admin123!`
   - Customer: `customer@example.com` / `Customer123!`

## Troubleshooting

- **Backend won't start:** Check DATABASE_URL is correct
- **Frontend can't connect:** Verify VITE_API_URL matches backend URL
- **CORS errors:** Update CORS_ORIGIN in backend env vars
- **Database empty:** Run seed command in backend shell
