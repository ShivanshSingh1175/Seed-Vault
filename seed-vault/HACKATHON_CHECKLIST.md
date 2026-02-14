# ✅ Hackathon Submission Checklist

Complete checklist to ensure your Bio-Cultural Seed Vault is demo-ready.

---

## 🔧 Technical Setup

### Database (Supabase)
- [ ] Supabase account created
- [ ] New project created and provisioned
- [ ] `schema.sql` executed successfully
- [ ] Seeds table has 50 rows
- [ ] Vaults table has 10 rows
- [ ] Events table exists (empty is OK)
- [ ] API credentials copied (URL + anon key)
- [ ] PostGIS extension enabled

### Backend (Local/Render)
- [ ] Python 3.9+ installed
- [ ] Virtual environment created
- [ ] Dependencies installed (`requirements.txt`)
- [ ] `.env` file created with Supabase credentials
- [ ] Backend runs locally (`uvicorn main:app --reload`)
- [ ] `/docs` endpoint accessible
- [ ] `/seeds` returns data
- [ ] `/vaults` returns data
- [ ] CORS configured for frontend origin

### Frontend (Local/Vercel)
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env` file created with API URL
- [ ] Frontend runs locally (`npm run dev`)
- [ ] Map loads with markers
- [ ] Seed markers visible (50 markers)
- [ ] Vault markers visible (10 markers)
- [ ] No console errors

### Smart Contract (Sepolia)
- [ ] MetaMask installed
- [ ] Sepolia network added to MetaMask
- [ ] Test ETH acquired (0.1+ ETH)
- [ ] Contract deployed via Remix
- [ ] Contract address copied
- [ ] Contract visible on Sepolia Etherscan
- [ ] Frontend `.env` updated with contract address
- [ ] Test transaction successful

---

## 🎨 User Interface

### Map Dashboard
- [ ] Map centers on North India
- [ ] Zoom controls work
- [ ] Seed markers color-coded by risk
- [ ] Vault markers visible (blue squares)
- [ ] Clicking markers shows popups
- [ ] Popups display seed/vault details
- [ ] Legend visible in bottom-right
- [ ] Map responsive to window size

### Flood Simulator
- [ ] District dropdown populated
- [ ] "Trigger Flood Alert" button works
- [ ] Button shows loading state
- [ ] Risk scores increase after trigger
- [ ] Map markers update colors
- [ ] Event logged in event log

### Seed List
- [ ] Seeds sorted by risk score
- [ ] High-risk seeds at top
- [ ] Resilience scores displayed
- [ ] Risk scores displayed
- [ ] Color-coded cards (red/orange/green)
- [ ] "Evacuate" button visible for high-risk
- [ ] Evacuation works and logs event

### Vault Panel
- [ ] All vaults displayed
- [ ] Funding goals shown
- [ ] Current raised amounts shown
- [ ] Progress bars accurate
- [ ] Amount input field works
- [ ] "Fund" button disabled without wallet
- [ ] "Fund" button works with wallet
- [ ] Transaction confirmation shown

### Wallet Connection
- [ ] "Connect MetaMask" button visible
- [ ] Connection prompt appears
- [ ] Wallet address displayed when connected
- [ ] Network validation works (Sepolia only)
- [ ] "Disconnect" button works
- [ ] Connection persists on refresh

### Event Log
- [ ] Recent events displayed
- [ ] Events sorted by timestamp (newest first)
- [ ] Event types color-coded
- [ ] Icons displayed correctly
- [ ] Transaction hashes shown (if applicable)
- [ ] Timestamps formatted correctly

---

## 🧪 Functionality Testing

### Core Features
- [ ] Flood alert increases risk scores
- [ ] Seed evacuation resets risk score
- [ ] Vault funding updates progress bar
- [ ] Events logged for all actions
- [ ] Data refreshes automatically (10s polling)
- [ ] No data loss on page refresh

### Edge Cases
- [ ] Works with no wallet connected (read-only)
- [ ] Handles MetaMask rejection gracefully
- [ ] Handles API errors gracefully
- [ ] Handles slow network connections
- [ ] Works on different screen sizes
- [ ] Works in different browsers (Chrome, Firefox)

### Performance
- [ ] Page loads in < 5 seconds
- [ ] Map renders in < 3 seconds
- [ ] API responses in < 1 second
- [ ] No memory leaks (check DevTools)
- [ ] Smooth animations and transitions

---

## 📦 Deployment

### Backend Deployment (Render)
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] Render account created
- [ ] Web service created
- [ ] Build command configured
- [ ] Start command configured
- [ ] Environment variables set
- [ ] Deployment successful
- [ ] Service URL accessible
- [ ] `/docs` endpoint works
- [ ] CORS allows frontend origin

### Frontend Deployment (Vercel)
- [ ] Vercel account created
- [ ] Project imported from GitHub
- [ ] Framework preset: Vite
- [ ] Root directory: `frontend`
- [ ] Environment variables set
- [ ] Build successful
- [ ] Deployment URL accessible
- [ ] Map loads correctly
- [ ] API calls work (check Network tab)
- [ ] MetaMask connection works

### Smart Contract
- [ ] Contract deployed to Sepolia
- [ ] Contract address documented
- [ ] Etherscan link available
- [ ] Test vaults created (optional)
- [ ] Test funding transaction completed

---

## 📝 Documentation

### Code Documentation
- [ ] README.md complete
- [ ] QUICKSTART.md available
- [ ] DEPLOYMENT.md available
- [ ] DEMO_SCRIPT.md available
- [ ] Code comments added
- [ ] API endpoints documented
- [ ] Smart contract functions documented

### Repository
- [ ] `.gitignore` configured
- [ ] `.env.example` files present
- [ ] No secrets committed
- [ ] Clean commit history
- [ ] Descriptive commit messages
- [ ] Repository public (or accessible to judges)

### Submission Materials
- [ ] Project title clear
- [ ] Short description (< 100 words)
- [ ] Long description (< 500 words)
- [ ] Screenshots prepared (3-5 images)
- [ ] Demo video recorded (optional)
- [ ] Team members listed
- [ ] Technologies listed
- [ ] Links included (GitHub, demo, contract)

---

## 🎬 Demo Preparation

### Before Demo
- [ ] Backend running and accessible
- [ ] Frontend deployed and accessible
- [ ] MetaMask connected to Sepolia
- [ ] Wallet has 0.05+ ETH
- [ ] Browser zoom at 100%
- [ ] Unnecessary tabs closed
- [ ] Notifications disabled
- [ ] Demo script printed/memorized
- [ ] Backup screenshots ready
- [ ] Timer ready (2 minutes)

### Demo Flow Rehearsal
- [ ] Opening (15s) - Show map
- [ ] Feature 1 (20s) - Seed intelligence
- [ ] Feature 2 (30s) - Flood simulation
- [ ] Feature 3 (45s) - Blockchain funding
- [ ] Feature 4 (10s) - Event logging
- [ ] Total time: < 2 minutes

### Backup Plans
- [ ] Screenshots if live demo fails
- [ ] Video recording if internet fails
- [ ] Slide deck if everything fails
- [ ] Technical explanation prepared
- [ ] Impact story prepared

---

## 🏆 Judging Criteria

### Technical Implementation (30%)
- [ ] Full-stack application works
- [ ] Smart contract deployed and functional
- [ ] Clean, maintainable code
- [ ] Proper error handling
- [ ] Security best practices

### Innovation (25%)
- [ ] Novel use of blockchain
- [ ] Creative problem-solving
- [ ] Unique features
- [ ] Technical complexity

### Social Impact (25%)
- [ ] Addresses real problem
- [ ] Clear value proposition
- [ ] Scalable solution
- [ ] Measurable impact

### Presentation (20%)
- [ ] Clear explanation
- [ ] Engaging demo
- [ ] Professional materials
- [ ] Time management

---

## 🐛 Common Issues & Fixes

### "Cannot connect to backend"
- ✅ Check backend is running
- ✅ Verify API URL in frontend `.env`
- ✅ Check CORS configuration
- ✅ Test `/docs` endpoint directly

### "MetaMask not connecting"
- ✅ Ensure MetaMask installed
- ✅ Switch to Sepolia network
- ✅ Check contract address in `.env`
- ✅ Refresh page and retry

### "Map not loading"
- ✅ Check browser console for errors
- ✅ Verify Leaflet CSS loaded
- ✅ Check seed data exists in database
- ✅ Clear browser cache

### "Transaction failing"
- ✅ Ensure sufficient ETH for gas
- ✅ Verify on Sepolia network
- ✅ Check contract address correct
- ✅ Try increasing gas limit

### "No data showing"
- ✅ Verify `load_data.py` ran successfully
- ✅ Check Supabase Table Editor
- ✅ Test API endpoints directly
- ✅ Check backend logs for errors

---

## 📊 Pre-Submission Test

Run through this complete flow:

1. **Fresh Browser Session**
   - [ ] Open incognito/private window
   - [ ] Navigate to deployed frontend
   - [ ] Verify map loads

2. **Read-Only Features**
   - [ ] View seeds on map
   - [ ] Click seed markers
   - [ ] View vaults
   - [ ] Trigger flood alert
   - [ ] Verify risk scores increase

3. **Wallet Features**
   - [ ] Connect MetaMask
   - [ ] Verify Sepolia network
   - [ ] Fund a vault (0.01 ETH)
   - [ ] Wait for confirmation
   - [ ] Verify progress bar updates

4. **Event Logging**
   - [ ] Check event log
   - [ ] Verify all events logged
   - [ ] Check timestamps

5. **Mobile Test** (Optional)
   - [ ] Open on mobile device
   - [ ] Verify responsive design
   - [ ] Test basic functionality

---

## 🎯 Final Checks

### 30 Minutes Before Submission
- [ ] All features working
- [ ] No console errors
- [ ] Demo rehearsed
- [ ] Screenshots captured
- [ ] Links tested
- [ ] Team ready

### 10 Minutes Before Submission
- [ ] Final test of live demo
- [ ] Backup materials ready
- [ ] Submission form filled
- [ ] Team coordinated

### At Submission
- [ ] Submit on time
- [ ] Verify submission received
- [ ] Share links with team
- [ ] Celebrate! 🎉

---

## 📞 Emergency Contacts

If something breaks:

1. **Backend Issues**: Check Render logs
2. **Frontend Issues**: Check Vercel logs
3. **Database Issues**: Check Supabase logs
4. **Blockchain Issues**: Check Sepolia Etherscan

---

## 🎊 Post-Submission

After submitting:
- [ ] Share on social media
- [ ] Add to portfolio
- [ ] Write blog post
- [ ] Thank team members
- [ ] Plan improvements
- [ ] Prepare for questions

---

**Good luck! You've built something amazing! 🚀**
