# Planning Portal

High-integrity digital submission platform for architects using geospatial data to automate the preliminary "Validation & Risk" phase of planning applications.

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), React 19, Tailwind CSS 4, TypeScript
- **Backend**: Node.js, Express, TypeScript
- **Database**: Supabase (PostgreSQL)
- **Mapping**: Mapbox GL JS, OS Vector Tiles API, OS Features API
- **Geospatial**: Turf.js, Proj4

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- iBex API key

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in your API keys:
   ```bash
   cp .env.example .env
   ```

3. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

4. Install backend dependencies:
   ```bash
   cd ../backend
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

- `frontend/` - Next.js application
- `backend/` - Express API server
- `data/` - GeoJSON constraint files (flood risk, conservation areas, green belt)


## Environment Variables

See `.env.example` for required environment variables.

## Features

- Interactive OS vector tile map with constraint overlays
- Automated site assessment with iBex API integration
- Constraint detection (Flood Risk, Conservation Areas, Green Belt)
- Documentation vault with automated checklist generation
- Planning application form submission (coming soon)
# planningportalfinal
