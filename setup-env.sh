#!/bin/bash

# Setup script for Planning Portal environment variables

echo "Setting up environment variables for Planning Portal..."

# Create root .env file
cat > .env << 'EOF'
# iBex API Configuration
IBEX_API_KEY=your_ibex_api_key_here
IBEX_API_URL=https://ibex.seractech.co.uk

# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_KEY=your_supabase_service_key_here

# OS Maps API (optional)
OS_MAPS_API_KEY=your_os_maps_api_key_here

# Backend API URL (for frontend)
NEXT_PUBLIC_API_URL=http://localhost:3001

# Backend Port
PORT=3001
EOF

echo "✓ Created .env file in root directory"

# Create frontend .env.local file
cat > frontend/.env.local << 'EOF'
# Supabase Configuration (Client-side)
# These variables are exposed to the browser, so use the anon key only
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:3001
EOF

echo "✓ Created frontend/.env.local file"

echo ""
echo "Environment files created successfully!"
echo ""
echo "Next steps:"
echo "1. Edit .env and replace 'your-project.supabase.co' with your actual Supabase project URL"
echo "2. Replace 'your_supabase_anon_key_here' with your Supabase anonymous key"
echo "3. Replace 'your_supabase_service_key_here' with your Supabase service role key"
echo "4. Replace 'your_ibex_api_key_here' with your iBex API key (if you have one)"
echo ""
echo "To get your Supabase keys:"
echo "1. Go to https://supabase.com and sign in"
echo "2. Select your project (or create a new one)"
echo "3. Go to Settings > API"
echo "4. Copy the 'Project URL' and 'anon public' key"
echo "5. Copy the 'service_role' key (keep this secret!)"
