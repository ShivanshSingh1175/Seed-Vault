# ⚡ Quick Reference Card

Essential commands and info for the Bio-Cultural Seed Vault.

---

## 🚀 Start Commands

```bash
# Backend
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python -m uvicorn main:app --reload

# Frontend (new terminal)
cd frontend
npm run dev

# Load Data
cd data
python load_data.py

# Test API
cd backend
python test_api.py
```

---

## 🔗 URLs

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs
- **Remix IDE:** https://remix.ethereum.org
- **Sepolia Faucet:** https://sepoliafaucet.com
- **Sepolia Explorer:** https://sepolia.etherscan.io

---

## 📊 API Endpoints

```bash
# Health check
GET /

# Get all seeds
GET /seeds

# Get seeds near location
GET /seeds?lat=28.6139&lng=77.2090&radius=100

# Trigger flood alert
POST /flood-alert/Dehradun

# Get vaults
GET /vaults

# Record funding
POST /fund-vault/{vault_id}
Body: {"amount": 0.01, "tx_hash": "0x..."}

# Evacuate seed
POST /evacuate-seed/{seed_id}

# Get events
GET /events?limit=20
```

---

## 🗄️ Database Queries

```sql
-- Check seeds
SELECT COUNT(*) FROM seeds;
SELECT name, risk_score FROM seeds ORDER BY risk_score DESC LIMIT 10;

-- Check vaults
SELECT COUNT(*) FROM vaults;
SELECT name, contract_vault_id, raised, funding_goal FROM vaults;

-- Check events
SELECT type, timestamp FROM events ORDER BY timestamp DESC LIMIT 10;

-- Add contract_vault_id column (migration)
ALTER TABLE vaults ADD COLUMN IF NOT EXISTS contract_vault_id INTEGER;

-- Link vault to contract
UPDATE vaults SET contract_vault_id = 0 WHERE name = 'Dehradun Community Vault';

-- Reset risk scores
UPDATE seeds SET risk_score = 0.0;
```

---

## ⛓️ Smart Contract Functions

```solidity
// Create vault (owner only)
createVault("Vault Name", "0xWalletAddress", 1000000000000000000)
// Returns: vaultId (0, 1, 2...)

// Fund vault
fundVault(0)  // Send ETH with transaction
// Emits: VaultFunded event

// Get vault details
getVault(0)
// Returns: (name, wallet, goal, raised, balance, createdAt)

// Check vault count
vaultCount()
// Returns: number of vaults

// Get funding progress
getFundingProgress(0)
// Returns: percentage (0-100)

// Withdraw funds (community wallet only)
withdrawFunds(0, 50000000000000000)  // 0.05 ETH
```

---

## 🔧 Environment Variables

**backend/.env**
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJhbGc...
```

**frontend/.env**
```
VITE_API_URL=http://localhost:8000
VITE_CONTRACT_ADDRESS=0x...
```

**data/.env**
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=eyJhbGc...
```

---

## 🐛 Common Issues

### Backend won't start
```bash
# Check Python version
python --version  # Need 3.9+

# Activate venv
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

### Frontend won't start
```bash
# Check Node version
node --version  # Need 18+

# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### No data showing
```bash
# Load data
cd data
python load_data.py

# Check database
# Go to Supabase > Table Editor > seeds
```

### MetaMask not connecting
- Ensure MetaMask installed
- Switch to Sepolia network
- Get test ETH from faucet
- Refresh page

### Map not loading
- Check browser console (F12)
- Clear cache (Ctrl+Shift+R)
- Verify backend is running
- Check API_URL in .env

---

## 📝 Git Commands

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/user/repo.git
git push -u origin main

# Update
git add .
git commit -m "Description"
git push

# Check status
git status
git log --oneline
```

---

## 🚀 Deployment

### Render (Backend)
```
Build: pip install -r requirements.txt
Start: uvicorn main:app --host 0.0.0.0 --port $PORT
Env: SUPABASE_URL, SUPABASE_KEY
```

### Vercel (Frontend)
```
Framework: Vite
Root: frontend
Build: npm run build
Output: dist
Env: VITE_API_URL, VITE_CONTRACT_ADDRESS
```

### Remix (Contract)
```
1. Copy SeedVault.sol
2. Compile 0.8.20
3. Deploy to Sepolia
4. Copy address
5. Update frontend .env
```

---

## 🧪 Testing Checklist

- [ ] Backend /docs loads
- [ ] Frontend map shows markers
- [ ] Flood alert increases risk scores
- [ ] Seed evacuation works
- [ ] MetaMask connects
- [ ] Vault funding works
- [ ] Events log updates
- [ ] No console errors

---

## 📊 Project Stats

- **Files:** 40+
- **Lines of Code:** ~5,500
- **Components:** 6 React components
- **API Endpoints:** 8
- **Database Tables:** 3
- **Smart Contract Functions:** 6
- **Sample Seeds:** 50
- **Sample Vaults:** 10

---

## 🎯 Demo Flow (2 min)

1. **Show Map** (15s) - Pan, show markers
2. **Trigger Flood** (30s) - Select district, watch update
3. **Evacuate Seed** (20s) - Click high-risk, evacuate
4. **Fund Vault** (45s) - Connect wallet, fund 0.01 ETH
5. **Show Events** (10s) - Display log

---

## 📞 Key Files

```
seed-vault/
├── README.md                    ← Start here
├── QUICKSTART.md                ← Setup guide
├── REFACTOR_SUMMARY.md          ← v2.0 changes
├── VAULT_LINKING_GUIDE.md       ← Link vaults
├── backend/main.py              ← API logic
├── frontend/src/App.jsx         ← Main UI
├── contracts/SeedVault.sol      ← Smart contract
├── data/schema.sql              ← Database schema
└── data/seeds.csv               ← Sample data
```

---

## 💡 Pro Tips

1. **Use setup scripts:** `bash setup.sh` or `setup.bat`
2. **Test API first:** `python test_api.py`
3. **Link 2-3 vaults:** Enough for demo
4. **Practice demo:** Time yourself
5. **Have backups:** Screenshots, video
6. **Check console:** F12 for errors
7. **Clear cache:** Ctrl+Shift+R
8. **Read docs:** Everything is documented

---

## 🎓 Learning Resources

- **FastAPI:** https://fastapi.tiangolo.com
- **React:** https://react.dev
- **Solidity:** https://docs.soliditylang.org
- **Ethers.js:** https://docs.ethers.org
- **Leaflet:** https://leafletjs.com
- **Supabase:** https://supabase.com/docs

---

## ✅ Pre-Demo Checklist

- [ ] Backend running
- [ ] Frontend running
- [ ] MetaMask connected
- [ ] Wallet has 0.05 ETH
- [ ] Contract deployed
- [ ] 2-3 vaults linked
- [ ] Data loaded
- [ ] Demo practiced
- [ ] Backups ready

---

**Version:** 2.0.0
**Status:** Production Ready ✅
**Last Updated:** 2024
