# Environment Variables Setup Guide

## Quick Setup

Run the setup script to create the `.env` files:

```bash
chmod +x setup-env.sh
./setup-env.sh
```

Then edit the files and add your actual API keys.

## Manual Setup

### 1. Root Directory `.env` File

Create a `.env` file in the root directory (`/Users/phamngoctu/planningportal/.env`) with:

```env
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
```

### 2. Frontend `.env.local` File

Create a `.env.local` file in the frontend directory (`/Users/phamngoctu/planningportal/frontend/.env.local`) with:

```env
# Supabase Configuration (Client-side)
# These variables are exposed to the browser, so use the anon key only
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Getting Your Supabase Keys

1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Select your project (or create a new one)
3. Go to **Settings** → **API**
4. Copy the following:
   - **Project URL** → Use for `SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → Use for `SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** key → Use for `SUPABASE_SERVICE_KEY` (keep this secret!)

## Important Notes

- **Never commit `.env` or `.env.local` files to git** (they're already in `.gitignore`)
- The `NEXT_PUBLIC_*` variables are exposed to the browser - only use the anon key
- The `SUPABASE_SERVICE_KEY` should only be used in the backend (server-side)
- Replace all placeholder values with your actual keys before running the application

## File Locations

- Root `.env`: `/Users/phamngoctu/planningportal/.env` (for backend)
- Frontend `.env.local`: `/Users/phamngoctu/planningportal/frontend/.env.local` (for Next.js)

## Verification

After setting up your environment variables, verify they're loaded:

**Backend:**
```bash
cd backend
npm run dev
# Check console for any missing env variable warnings
```

**Frontend:**
```bash
cd frontend
npm run dev
# Check browser console for any Supabase connection errors
```
