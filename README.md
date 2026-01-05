# Cloud Luxury Beauty E-commerce Platform

A full-stack beauty e-commerce platform with a cloud-luxury aesthetic inspired by Kylie Cosmetics.

## Features

- **Product Management**: Products with variants (shades, sizes, bundles), inventory tracking
- **Categories**: Makeup, Skincare, Tools, Body, Fragrance, Limited Editions, Bundles
- **Shopping Cart**: Client-side cart synced with backend on login
- **Checkout**: Complete order processing with inventory management
- **Coupons**: Percentage, fixed, BOGO, category-specific discounts
- **User Accounts**: Registration, login, profile, order history
- **Wishlist**: Per-user wishlist stored in backend
- **Admin Dashboard**: Manage products, categories, coupons, orders, users
- **Search & Filters**: Search by name/description, filter by category, price, featured
- **Featured Collections**: Curated product collections on homepage

## Tech Stack

### Backend
- Node.js + TypeScript + Express
- Prisma ORM + PostgreSQL
- JWT authentication (access + refresh tokens)
- Winston logging
- Jest + Supertest for testing

### Frontend
- React + TypeScript + Vite
- CSS Modules
- React Router
- Axios with token refresh

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14.0
- Docker & Docker Compose (optional)

## Quick Start

### Option 1: Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd cloud-luxury-beauty
```

2. Copy environment files:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update `.env` files with your configuration (see Configuration section)

4. Start with Docker:
```bash
docker-compose up -d
```

5. Run migrations and seed:
```bash
docker-compose exec backend npm run prisma:migrate
docker-compose exec backend npm run prisma:seed
```

6. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- API Docs: http://localhost:3000/api-docs

### Option 2: Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd cloud-luxury-beauty
```

2. Install dependencies:
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

3. Set up PostgreSQL database:
```bash
# Create database
createdb cloud_luxury_beauty
```

4. Configure environment:
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

5. Update `.env` files (see Configuration section)

6. Run migrations and seed:
```bash
cd backend
npm run prisma:migrate
npm run prisma:seed
```

7. Start development servers:
```bash
# From root directory
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Configuration

### Backend Environment Variables

Create `backend/.env`:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/cloud_luxury_beauty
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
LOG_LEVEL=info
```

### Frontend Environment Variables

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Cloud Luxury Beauty
```

## Database Setup

### Prisma Commands

```bash
cd backend

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database
npm run prisma:seed

# Open Prisma Studio
npm run prisma:studio
```

## Project Structure

```
cloud-luxury-beauty/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tests/
│   └── package.json
├── deploy/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   ├── render.yaml
│   ├── railway.template.json
│   └── fly.toml
└── docker-compose.yml
```

## API Documentation

See `api-docs.md` for complete API documentation.

## Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

### Render

1. Connect your repository to Render
2. Use `deploy/render.yaml` configuration
3. Set environment variables in Render dashboard

### Railway

1. Connect your repository to Railway
2. Use `deploy/railway.template.json` configuration
3. Set environment variables in Railway dashboard

### Fly.io

1. Install Fly CLI
2. Run: `fly launch --config deploy/fly.toml`
3. Set secrets: `fly secrets set KEY=value`

## Default Admin Account

After seeding:
- Email: admin@cloudluxury.com
- Password: Admin123!

**Change this immediately in production!**

## Contributing

See `CONTRIBUTING.md` for guidelines.

## License

MIT License - see `LICENSE` file.

## Support

For issues and questions, please open an issue on GitHub.
