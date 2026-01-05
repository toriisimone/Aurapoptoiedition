# 🚀 Deploy Now - Step by Step

## Option 1: Render.com (Easiest - Free Tier)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy Database
1. Go to https://render.com → Sign up/Login
2. Click **"New +"** → **"PostgreSQL"**
3. Settings:
   - **Name:** `cloud-luxury-db`
   - **Plan:** Free
   - Click **"Create Database"**
4. **Copy the "Internal Database URL"** (starts with `postgresql://`)

### 3. Deploy Backend
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub repository
3. Settings:
   - **Name:** `cloud-luxury-backend`
   - **Environment:** `Node`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run prisma:generate && npm run build`
   - **Start Command:** `npm run prisma:migrate && npm start`

4. **Environment Variables** (click "Advanced"):
   ```
   NODE_ENV=production
   PORT=3000
   DATABASE_URL=<paste-internal-database-url-from-step-2>
   JWT_SECRET=<use-random-32-chars>
   JWT_REFRESH_SECRET=<use-random-32-chars>
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   CORS_ORIGIN=https://cloud-luxury-frontend.onrender.com
   LOG_LEVEL=info
   ```

5. Click **"Create Web Service"**
6. **Wait for deployment** (takes 5-10 minutes)
7. **Copy your backend URL** (e.g., `https://cloud-luxury-backend.onrender.com`)

### 4. Seed Database
1. Once backend is deployed, go to backend service
2. Click **"Shell"** tab
3. Run:
   ```bash
   npm run prisma:seed
   ```
4. Wait for "Database seeded successfully!"

### 5. Deploy Frontend
1. Click **"New +"** → **"Static Site"**
2. Connect your GitHub repository
3. Settings:
   - **Name:** `cloud-luxury-frontend`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `frontend/dist`

4. **Environment Variable**:
   ```
   VITE_API_URL=https://cloud-luxury-backend.onrender.com/api
   ```
   (Replace with your actual backend URL)

5. Click **"Create Static Site"**

### 6. Update CORS
1. Go back to backend service → **"Environment"**
2. Update `CORS_ORIGIN` to your frontend URL:
   ```
   CORS_ORIGIN=https://cloud-luxury-frontend.onrender.com
   ```
3. Click **"Save Changes"** (will auto-redeploy)

### 7. Done! 🎉
- Your site: `https://cloud-luxury-frontend.onrender.com`
- Login: `admin@cloudluxury.com` / `Admin123!`

---

## Option 2: Railway (Alternative)

### 1. Deploy Database
1. Go to https://railway.app → Sign up/Login
2. **"New Project"** → **"Database"** → **"PostgreSQL"**
3. Click database → **"Connect"** → Copy **"Connection URL"**

### 2. Deploy Backend
1. **"New"** → **"GitHub Repo"** → Select your repo
2. Railway auto-detects Node.js
3. Click service → **"Settings"** → **"Root Directory"** → Set to `backend`
4. **"Variables"** tab → Add:
   ```
   DATABASE_URL=<connection-url-from-step-1>
   NODE_ENV=production
   PORT=3000
   JWT_SECRET=<random-32-chars>
   JWT_REFRESH_SECRET=<random-32-chars>
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   CORS_ORIGIN=<your-frontend-url>
   LOG_LEVEL=info
   ```
5. **"Deployments"** → Wait for build
6. Click **"Deploy"** → Copy URL

### 3. Seed Database
1. Click backend service → **"Deploy Logs"** → **"View Logs"**
2. Or use Railway CLI:
   ```bash
   railway run --service backend npm run prisma:seed
   ```

### 4. Deploy Frontend
1. **"New"** → **"GitHub Repo"** → Same repo
2. **"Settings"** → **"Root Directory"** → `frontend`
3. **"Variables"** → Add:
   ```
   VITE_API_URL=<your-backend-url>/api
   ```
4. **"Settings"** → **"Build Command"** → `npm install && npm run build`
5. **"Settings"** → **"Start Command"** → Leave empty (static site)

---

## Generate JWT Secrets

**Option A - Online:**
- Go to https://randomkeygen.com/
- Use "CodeIgniter Encryption Keys" (32+ characters)

**Option B - Command Line:**
```bash
# Mac/Linux:
openssl rand -base64 32

# Windows PowerShell:
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
```

---

## Quick Checklist

- [ ] Code pushed to GitHub
- [ ] Database deployed and URL copied
- [ ] Backend deployed with all env vars
- [ ] Database seeded (ran `npm run prisma:seed`)
- [ ] Frontend deployed with backend URL
- [ ] CORS updated in backend
- [ ] Test login works

---

## Troubleshooting

**Backend won't start:**
- Check DATABASE_URL is correct
- Ensure JWT secrets are set
- Check build logs for errors

**Frontend can't connect:**
- Verify VITE_API_URL matches backend URL exactly
- Check CORS_ORIGIN includes frontend URL
- Ensure backend is running

**Database empty:**
- Run seed command in backend shell/terminal
- Check database connection string

**CORS errors:**
- Update CORS_ORIGIN in backend env vars
- Include protocol (https://) in URL
- No trailing slash
