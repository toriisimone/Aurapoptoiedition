# Deployment Guide

## Quick Start - Local Development (Recommended)

### Option 1: Using Docker (Easiest)

1. **Make sure Docker Desktop is running**

2. **Start all services:**
```bash
docker-compose up -d
```

3. **Run database migrations and seed:**
```bash
docker-compose exec backend npm run prisma:migrate
docker-compose exec backend npm run prisma:seed
```

4. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000
   - Health Check: http://localhost:3000/health

5. **View logs:**
```bash
docker-compose logs -f
```

6. **Stop services:**
```bash
docker-compose down
```

### Option 2: Local Development (Without Docker)

#### Prerequisites
- Node.js >= 18.0.0
- PostgreSQL >= 14.0
- npm >= 9.0.0

#### Steps

1. **Install PostgreSQL and create database:**
```bash
# Create database
createdb cloud_luxury_beauty

# Or using psql:
psql -U postgres
CREATE DATABASE cloud_luxury_beauty;
\q
```

2. **Install dependencies:**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

3. **Set up backend:**
```bash
cd backend

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed
```

4. **Start backend:**
```bash
# From backend directory
npm run dev
```

5. **Start frontend (in a new terminal):**
```bash
cd frontend
npm run dev
```

6. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## Default Login Credentials

After seeding:
- **Admin:**
  - Email: `admin@cloudluxury.com`
  - Password: `Admin123!`

- **Customer:**
  - Email: `customer@example.com`
  - Password: `Customer123!`

## Production Deployment

### Render.com

1. Create a new PostgreSQL database on Render
2. Create a new Web Service for backend
3. Create a new Static Site for frontend
4. Use the `deploy/render.yaml` configuration
5. Set environment variables in Render dashboard

### Railway

1. Connect your GitHub repository
2. Railway will auto-detect the project
3. Add PostgreSQL service
4. Set environment variables
5. Deploy

### Fly.io

1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Login: `fly auth login`
3. Launch: `fly launch --config deploy/fly.toml`
4. Set secrets: `fly secrets set KEY=value`

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env file
- Verify database exists

### Port Already in Use
- Change ports in docker-compose.yml or .env files
- Kill process using the port: `lsof -ti:3000 | xargs kill`

### Prisma Issues
- Run `npm run prisma:generate` in backend directory
- Check DATABASE_URL is correct
- Ensure migrations are up to date

### Frontend Can't Connect to Backend
- Verify VITE_API_URL in frontend/.env
- Check CORS_ORIGIN in backend/.env
- Ensure backend is running
