# Starting the Planning Portal Servers

## Quick Start

### Option 1: Start Both Servers Together (Recommended)

Open a terminal and run:

```bash
cd /Users/phamngoctu/planningportal
./start-all.sh
```

This will:
- Install dependencies if needed
- Start the backend server on port 3001
- Start the frontend server on port 3000
- Show logs from both servers

Press `Ctrl+C` to stop both servers.

### Option 2: Start Servers Separately

You'll need **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd /Users/phamngoctu/planningportal
./start-backend.sh
```

**Terminal 2 - Frontend:**
```bash
cd /Users/phamngoctu/planningportal
./start-frontend.sh
```

### Option 3: Manual Start

**Backend:**
```bash
cd /Users/phamngoctu/planningportal/backend
npm install  # First time only
npm run dev
```

**Frontend:**
```bash
cd /Users/phamngoctu/planningportal/frontend
npm install  # First time only
npm run dev
```

## Access the Application

Once both servers are running:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## Troubleshooting

### Port Already in Use

If you see "port already in use" errors:

**Backend (port 3001):**
```bash
lsof -ti:3001 | xargs kill -9
```

**Frontend (port 3000):**
```bash
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing

If `npm install` fails, try:
```bash
npm cache clean --force
npm install
```

### Environment Variables Missing

Make sure you have:
- `.env` file in the root directory
- `frontend/.env.local` file with Supabase keys

### Backend Won't Start

1. Check that `.env` file exists in root directory
2. Verify Supabase keys are set correctly
3. Check backend logs: `tail -f backend.log`

### Frontend Won't Start

1. Check that `frontend/.env.local` exists
2. Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set
3. Check frontend logs: `tail -f frontend.log`

## Verifying Everything Works

1. **Backend Health Check:**
   ```bash
   curl http://localhost:3001/health
   ```
   Should return: `{"status":"ok"}`

2. **Frontend:**
   - Open http://localhost:3000 in your browser
   - You should see the Planning Portal home page

3. **Test Site Assessment:**
   - Click "Site Assessment" on the home page
   - The map should load (may take a moment)

## Next Steps

Once servers are running:
1. Open http://localhost:3000 in your browser
2. Test the Site Assessment feature
3. Try creating a new planning application
4. Check the browser console for any errors

## Stopping Servers

- If using `start-all.sh`: Press `Ctrl+C`
- If running separately: Press `Ctrl+C` in each terminal
- To force kill: Use the port kill commands above
