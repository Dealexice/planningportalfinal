#!/bin/bash

# Start Backend Server
echo "🚀 Starting Backend Server..."
cd "$(dirname "$0")/backend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Check if .env exists
if [ ! -f "../.env" ]; then
    echo "⚠️  Warning: .env file not found in root directory"
    echo "   Please create .env file with your API keys"
    exit 1
fi

echo "✅ Starting backend server on http://localhost:3001"
npm run dev
