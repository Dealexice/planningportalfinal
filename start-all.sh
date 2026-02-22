#!/bin/bash

# Start both Backend and Frontend servers
echo "🚀 Starting Planning Portal..."
echo ""

# Get the directory of this script
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit
}

trap cleanup SIGINT SIGTERM

# Start backend in background
echo "📡 Starting Backend Server..."
cd "$SCRIPT_DIR/backend"

if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

if [ ! -f "../.env" ]; then
    echo "❌ Error: .env file not found in root directory"
    echo "   Please create .env file with your API keys"
    exit 1
fi

npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "   Backend PID: $BACKEND_PID"
echo "   Backend logs: backend.log"
sleep 3

# Start frontend in background
echo "🌐 Starting Frontend Server..."
cd "$SCRIPT_DIR/frontend"

if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

if [ ! -f ".env.local" ]; then
    echo "❌ Error: .env.local file not found in frontend directory"
    echo "   Please create frontend/.env.local file with your Supabase keys"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "   Frontend PID: $FRONTEND_PID"
echo "   Frontend logs: frontend.log"
sleep 3

echo ""
echo "✅ Servers started successfully!"
echo ""
echo "📍 Backend:  http://localhost:3001"
echo "📍 Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
