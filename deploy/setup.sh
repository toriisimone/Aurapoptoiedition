#!/bin/bash
# Quick setup script for deployment

echo "🚀 Cloud Luxury Beauty - Deployment Setup"
echo "=========================================="

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo "⚠️  Creating backend/.env..."
    cat > backend/.env << EOF
NODE_ENV=production
PORT=3000
DATABASE_URL=your-database-url-here
JWT_SECRET=$(openssl rand -base64 32)
JWT_REFRESH_SECRET=$(openssl rand -base64 32)
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=https://your-frontend-url.com
LOG_LEVEL=info
EOF
    echo "✅ Created backend/.env (update DATABASE_URL and CORS_ORIGIN)"
fi

if [ ! -f "frontend/.env" ]; then
    echo "⚠️  Creating frontend/.env..."
    cat > frontend/.env << EOF
VITE_API_URL=https://your-backend-url.com/api
VITE_APP_NAME=Cloud Luxury Beauty
EOF
    echo "✅ Created frontend/.env (update VITE_API_URL)"
fi

echo ""
echo "📝 Next steps:"
echo "1. Update DATABASE_URL in backend/.env"
echo "2. Update CORS_ORIGIN in backend/.env"
echo "3. Update VITE_API_URL in frontend/.env"
echo "4. Deploy to your platform (Render/Railway/Vercel)"
echo ""
echo "✨ Ready to deploy!"
