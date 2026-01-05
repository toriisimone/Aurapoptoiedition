# Cloud Luxury Beauty Backend

RESTful API for the Cloud Luxury Beauty e-commerce platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration

4. Run migrations:
```bash
npm run prisma:migrate
```

5. Seed database:
```bash
npm run prisma:seed
```

6. Start development server:
```bash
npm run dev
```

## API Endpoints

See root `api-docs.md` for complete API documentation.

## Database

Uses Prisma ORM with PostgreSQL.

### Prisma Commands

- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run migrations
- `npm run prisma:migrate:dev` - Create new migration
- `npm run prisma:seed` - Seed database
- `npm run prisma:studio` - Open Prisma Studio

## Testing

```bash
npm test
```

## Environment Variables

See `.env.example` for required variables.
