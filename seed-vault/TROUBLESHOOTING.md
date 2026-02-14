# 🔧 Troubleshooting Guide

Common issues and solutions for the Bio-Cultural Seed Vault.

---

## 🗄️ Database Issues

### Issue: "Connection refused" or "Invalid API key"

**Symptoms:**
- Backend fails to start
- API returns 500 errors
- No data showing in frontend

**Solutions:**
1. Verify Supabase credentials in `backend/.env`:
   ```bash
   # Check your .env file
   cat backend/.env
   ```
2. Go to Supabase Dashboard → Settings → API
3. Copy the correct URL and anon key
4. Ensure no extra spaces or quotes
5. Restart backend

### Issue: "Table does not exist"

**Symptoms:**
- API returns "relation does not exist" error
- Empty responses from `/seeds` or `/vaults`

**Solutions:**
1. Go to Supabase SQL Editor
2. Run `data/schema.sql` completely
3. Verify tables exist in Table Editor
4. Check for any SQL errors in execution log

### Issue: "No data in tables"

**Symptoms:**
- Tables exist but are empty
- Map shows no markers

**Solutions:**
1. Navigate to `data/` directory
2. Update `.env` with Supabase credentials
3. Run data loader:
   ```bash
   cd data
   pip install supabase python-dotenv
   python load_data.py
   ```
4. Verify in Supabase Table Editor

---

## 🔌 Backend Issues

### Issue: "Port 8000 already in use"

**Symptoms:**
- Backend won't start
- Error: "Address already in use"

**Solutions:**

**Windows:**
```cmd
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:8000 | xargs kill -9
```

Or use a different port:
```bash
uvicorn main:app --reload --port 8001
```

### Issue: "Module not found" errors

**Symptoms:**
- Import errors when starting backend
- Missing package errors

**Solutions:**
1. Ensure virtual environment is activated:
   ```bash
   # Mac/Linux
   source venv/bin/activate
   
   # Windows
   venv\Scripts\activate
   ```
2. Reinstall dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Check Python version (need 3.9+):
   ```bash
   python --version
   ```

### Issue: "CORS errors" in browser console

**Symptoms:**
- Frontend can't reach backend
- "Access-Control-Allow-Origin" errors

**Solutions:**
1. Check CORS middleware in `backend/main.py`:
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["*"],  # For development
       allow_credentials=True,
       allow_methods=["*"],
       allow_headers=["*"],
   )
   ```
2. Restart backend after changes
3. Clear browser cache
4. Try different browser

---

## 🎨 Frontend Issues

### Issue: "Cannot connect to API"

**Symptoms:**
- "Failed to fetch" errors
- No data loading
- Network errors in console

**Solutions:**
1. Verify backend is running:
   ```bash
   curl http://localhost:8000/
   ```
2. Check `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:8000
   ```
3. Ensure no trailing slash in URL
4. Restart frontend after .env changes:
   ```bash
   npm run dev
   ```

### Issue: "Map not loading"

**Symptoms:**
- Blank map area
- "Leaflet is not defined" error
- Map tiles not showing

**Solutions:**
1. Check browser console for errors
2. Verify Leaflet CSS is loaded in `index.html`:
   ```html
   <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
   ```
3. Clear browser cache (Ctrl+Shift+R)
4. Check network tab for failed requests
5. Try different browser

### Issue: "Markers not showing"

**Symptoms:**
- Map loads but no seed/vault markers
- Empty map

**Solutions:**
1. Check if backend returns data:
   ```bash
   curl http://localhost:8000/seeds
   ```
2. Open browser DevTools → Network tab
3. Check API responses
4. Verify data exists in Supabase
5. Check console for JavaScript errors

### Issue: "npm install fails"

**Symptoms:**
- Dependency installation errors
- Package conflicts

**Solutions:**
1. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   ```
2. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
3. Reinstall:
   ```bash
   npm install
   ```
4. Check Node.js version (need 18+):
   ```bash
   node --version
   ```

---

## 🔗 Blockchain Issues

### Issue: "MetaMask not connecting"

**Symptoms:**
- "Connect MetaMask" button doesn't work
- No MetaMask popup

**Solutions:**
1. Ensure MetaMask extension is installed
2. Check if MetaMask is unlocked
3. Refresh page and try again
4. Check browser console for errors
5. Try different browser
6. Disable other wallet extensions

### Issue: "Wrong network" error

**Symptoms:**
- "Please switch to Sepolia" message
- Transactions fail

**Solutions:**
1. Open MetaMask
2. Click network dropdown (top)
3. Select "Sepolia Test Network"
4. If not visible, enable "Show test networks" in settings
5. Refresh page

### Issue: "Insufficient funds" error

**Symptoms:**
- Transaction fails
- "Insufficient funds for gas" error

**Solutions:**
1. Get Sepolia test ETH from faucets:
   - https://sepoliafaucet.com
   - https://faucets.chain.link/sepolia
2. Wait 1-2 minutes for confirmation
3. Check balance in MetaMask
4. Try transaction again

### Issue: "Transaction fails" or "Reverted"

**Symptoms:**
- Transaction sent but reverts
- "Execution reverted" error

**Solutions:**
1. Verify contract address in `frontend/.env`
2. Check contract on Sepolia Etherscan
3. Ensure contract is deployed correctly
4. Try increasing gas limit
5. Check contract has no bugs

### Issue: "Contract not found"

**Symptoms:**
- "Contract not deployed" error
- Function calls fail

**Solutions:**
1. Verify contract address is correct
2. Check on Sepolia Etherscan:
   ```
   https://sepolia.etherscan.io/address/YOUR_ADDRESS
   ```
3. Redeploy contract if needed
4. Update `frontend/.env` with new address
5. Restart frontend

---

## 🚀 Deployment Issues

### Issue: "Render build fails"

**Symptoms:**
- Deployment fails on Render
- Build errors in logs

**Solutions:**
1. Check `requirements.txt` is in `backend/` directory
2. Verify build command:
   ```
   pip install -r requirements.txt
   ```
3. Check start command:
   ```
   uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
4. Ensure Python version is 3.9+
5. Check Render logs for specific errors

### Issue: "Vercel build fails"

**Symptoms:**
- Frontend deployment fails
- Build errors on Vercel

**Solutions:**
1. Check `package.json` is in `frontend/` directory
2. Verify framework preset is "Vite"
3. Check root directory is set to `frontend`
4. Verify build command: `npm run build`
5. Check output directory: `dist`
6. Review Vercel logs for errors

### Issue: "Environment variables not working"

**Symptoms:**
- API calls fail in production
- "undefined" values

**Solutions:**
1. In Render: Settings → Environment → Add variables
2. In Vercel: Settings → Environment Variables → Add
3. Ensure variable names match exactly
4. For Vite, prefix with `VITE_`:
   ```
   VITE_API_URL=https://your-api.onrender.com
   ```
5. Redeploy after adding variables

### Issue: "API CORS errors in production"

**Symptoms:**
- Frontend can't reach backend in production
- CORS errors in browser

**Solutions:**
1. Update CORS in `backend/main.py`:
   ```python
   allow_origins=[
       "https://your-frontend.vercel.app",
       "http://localhost:5173"  # For development
   ]
   ```
2. Redeploy backend
3. Clear browser cache
4. Test with curl:
   ```bash
   curl -H "Origin: https://your-frontend.vercel.app" \
        https://your-api.onrender.com/seeds
   ```

---

## 🐛 Common Runtime Errors

### Issue: "Risk scores not updating"

**Symptoms:**
- Flood alert triggered but scores don't change
- Map markers don't update colors

**Solutions:**
1. Check backend logs for errors
2. Verify database connection
3. Check if update query succeeds
4. Refresh frontend manually
5. Check polling interval (should be 10s)

### Issue: "Events not logging"

**Symptoms:**
- Actions complete but don't appear in event log
- Empty event log

**Solutions:**
1. Check backend `/events` endpoint:
   ```bash
   curl http://localhost:8000/events
   ```
2. Verify events table exists in Supabase
3. Check backend logs for insert errors
4. Verify foreign key constraints

### Issue: "Funding not updating progress bar"

**Symptoms:**
- Transaction succeeds but progress bar doesn't update
- Raised amount doesn't change

**Solutions:**
1. Check if backend `/fund-vault` was called
2. Verify transaction hash in event log
3. Check Supabase vault table for updates
4. Manually refresh page
5. Check browser console for errors

---

## 🔍 Debugging Tips

### Enable Verbose Logging

**Backend:**
```python
import logging
logging.basicConfig(level=logging.DEBUG)
```

**Frontend:**
```javascript
// Add to App.jsx
console.log('Seeds:', seeds)
console.log('Vaults:', vaults)
console.log('Events:', events)
```

### Check API Directly

```bash
# Test all endpoints
curl http://localhost:8000/
curl http://localhost:8000/seeds
curl http://localhost:8000/vaults
curl http://localhost:8000/events

# Test flood alert
curl -X POST http://localhost:8000/flood-alert/Dehradun

# Test with verbose output
curl -v http://localhost:8000/seeds
```

### Browser DevTools

1. Open DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Check Application tab for localStorage
5. Use React DevTools for component state

### Database Queries

```sql
-- Check seed count
SELECT COUNT(*) FROM seeds;

-- Check vault count
SELECT COUNT(*) FROM vaults;

-- Check recent events
SELECT * FROM events ORDER BY timestamp DESC LIMIT 10;

-- Check risk scores
SELECT name, risk_score FROM seeds ORDER BY risk_score DESC;
```

---

## 📞 Getting Help

If you're still stuck:

1. **Check Documentation**
   - README.md
   - QUICKSTART.md
   - ARCHITECTURE.md

2. **Review Logs**
   - Backend: Terminal output
   - Frontend: Browser console
   - Render: Deployment logs
   - Vercel: Function logs

3. **Test Components Individually**
   - Database: Supabase Table Editor
   - Backend: `/docs` endpoint
   - Frontend: Browser DevTools
   - Contract: Remix IDE

4. **Common Fixes**
   - Restart everything
   - Clear all caches
   - Delete and reinstall dependencies
   - Check environment variables
   - Verify network connectivity

5. **Create Minimal Reproduction**
   - Isolate the issue
   - Test with minimal code
   - Document steps to reproduce
   - Share error messages

---

## ✅ Health Check Script

Create `health_check.sh`:

```bash
#!/bin/bash

echo "🏥 Health Check"
echo "==============="

# Check backend
echo -n "Backend: "
curl -s http://localhost:8000/ > /dev/null && echo "✅" || echo "❌"

# Check seeds endpoint
echo -n "Seeds API: "
curl -s http://localhost:8000/seeds > /dev/null && echo "✅" || echo "❌"

# Check vaults endpoint
echo -n "Vaults API: "
curl -s http://localhost:8000/vaults > /dev/null && echo "✅" || echo "❌"

# Check frontend
echo -n "Frontend: "
curl -s http://localhost:5173/ > /dev/null && echo "✅" || echo "❌"

echo ""
echo "If any checks failed, see TROUBLESHOOTING.md"
```

Run with: `bash health_check.sh`

---

## 🎯 Quick Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| Backend won't start | Check .env, activate venv |
| Frontend won't start | Delete node_modules, npm install |
| No data showing | Run load_data.py |
| Map not loading | Clear cache, check Leaflet CSS |
| MetaMask not working | Switch to Sepolia, get test ETH |
| CORS errors | Update allow_origins, restart backend |
| Build fails | Check file paths, environment variables |
| Slow performance | Check network tab, optimize queries |

---

**Still having issues? Check the GitHub Issues or create a new one with:**
- Error message (full text)
- Steps to reproduce
- Environment (OS, browser, versions)
- Screenshots if applicable
