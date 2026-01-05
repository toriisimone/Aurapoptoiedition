# Development Notes

## Project Structure

This is a monorepo with separate backend and frontend workspaces.

## Key Design Decisions

### Backend
- Prisma ORM for type-safe database access
- JWT with refresh tokens for authentication
- Winston for structured logging
- Service layer pattern for business logic

### Frontend
- CSS Modules for scoped styling
- Context API for global state (Auth, Cart)
- Custom hooks for reusable logic
- Axios interceptors for token refresh

### Database
- PostgreSQL for relational data
- Prisma migrations for schema versioning
- Seed script for development data

## Color Palette

- `--color-blush: #fdf2f4`
- `--color-blush-dark: #f8e1e7`
- `--color-lavender: #f3f0ff`
- `--color-rose-gold: #b76e79`
- `--color-gold: #d4af37`
- `--color-text: #2d2d2d`
- `--color-text-light: #666666`
- `--glass: rgba(255, 255, 255, 0.7)`

## Typography

- Headings: 'Playfair Display', serif
- Body: 'Inter', sans-serif

## Future Enhancements

- Payment gateway integration (Stripe, PayPal)
- Email notifications
- Product reviews and ratings
- Advanced analytics
- Multi-language support
- Mobile app
