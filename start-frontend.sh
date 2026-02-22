#!/bin/bash

# Start Frontend Server
echo "🚀 Starting Frontend Server..."
cd "$(dirname "$0")/frontend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

# Check if .env.local exists
if [ ! -f ".env.local" ]; then
    echo "⚠️  Warning: .env.local file not found in frontend directory"
    echo "   Please create frontend/.env.local file with your Supabase keys"
    exit 1
fi

echo "✅ Starting frontend server on http://localhost:3000"
npm run dev
