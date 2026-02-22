# Planning Portal Setup Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Supabase account (free tier works)
- iBex API key (if available)

## Step 1: Install Dependencies

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
npm install
```

## Step 2: Set Up Environment Variables

1. Copy `.env.example` to `.env` in the root directory:
```bash
cp .env.example .env
```

2. Fill in your environment variables in `.env`:
   - `IBEX_API_KEY`: Your iBex API key
   - `IBEX_API_URL`: https://ibex.seractech.co.uk (default)
   - `SUPABASE_URL`: Your Supabase project URL
   - `SUPABASE_ANON_KEY`: Your Supabase anonymous key
   - `SUPABASE_SERVICE_KEY`: Your Supabase service role key
   - `NEXT_PUBLIC_API_URL`: http://localhost:3001 (backend URL)

3. Create a `.env.local` file in the `frontend` directory:
```bash
cd frontend
cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EOF
```

## Step 3: Set Up Supabase

1. Create a new Supabase project at https://supabase.com

2. Run the database schema:
   - Go to SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `backend/supabase/schema.sql`
   - Execute the SQL

3. Create a Storage bucket:
   - Go to Storage in your Supabase dashboard
   - Create a new bucket named `documents`
   - Set it to public (or configure RLS policies as needed)

## Step 4: Run the Application

### Terminal 1: Backend Server
```bash
cd backend
npm run dev
```
The backend will run on http://localhost:3001

### Terminal 2: Frontend Server
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:3000

## Step 5: Access the Application

Open your browser and navigate to:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/health (should return `{"status":"ok"}`)

## Project Structure

```
planningportal/
├── frontend/          # Next.js application
├── backend/           # Express API server
├── data/              # GeoJSON constraint files
├── .env               # Environment variables (create from .env.example)
└── README.md          # Project documentation
```

## Troubleshooting

### Backend won't start
- Check that port 3001 is not in use
- Verify all environment variables are set
- Check that dependencies are installed

### Frontend won't start
- Check that port 3000 is not in use
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

### Map not loading
- Check browser console for errors
- Verify backend is running and accessible
- Check CORS settings in backend

### Constraint overlays not showing
- Verify GeoJSON files are in the `data/` directory
- Check backend logs for constraint loading errors
- Ensure files are valid GeoJSON format

### iBex API errors
- Verify `IBEX_API_KEY` is set correctly
- Check API key has proper permissions
- Review iBex API documentation for rate limits

## Next Steps

1. **Authentication**: When ready, implement Supabase email/password authentication
2. **OS Vector Tiles**: Vector tile basemap via OS Maps API (implemented)
3. **Payment Integration**: Integrate Stripe or gov.uk Pay for actual payments
4. **PDF Generation**: Use a library like Puppeteer or PDFKit for receipt generation
5. **Testing**: Add unit and integration tests
6. **Deployment**: Deploy to Vercel (frontend) and Railway/Render (backend)

## Support

For issues or questions, refer to:
- Product Requirements Document: `Product Requirements Document: Architect (V3).md`
- Implementation Plan: See plan file in `.cursor/plans/`
