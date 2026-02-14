# 🌾 Bio-Cultural Flood-Resilient Seed Vault

A full-stack hackathon MVP that visualizes seed banks on a map, simulates flood alerts, calculates seed resilience scores, and enables blockchain-based funding of seed vaults.

**Version 2.0** - Refactored with critical fixes for production readiness.

> ⚠️ **Important:** If upgrading from v1, see [REFACTOR_SUMMARY.md](REFACTOR_SUMMARY.md) for breaking changes and migration guide.

## 🎯 Features

- **Interactive Map**: Seed locations, vault locations, and risk levels
- **Flood Alert Simulation**: Trigger alerts by district, increase risk scores
- **Seed Resilience Scoring**: Rule-based scoring using trait analysis
- **Blockchain Funding**: Smart contract on Sepolia testnet with MetaMask integration
- **Event Logging**: Track flood alerts, evacuations, and funding events

## 🧱 Tech Stack

- **Frontend**: React + Vite, TailwindCSS, Leaflet, Ethers.js
- **Backend**: FastAPI (Python), Supabase (PostgreSQL + PostGIS)
- **Blockchain**: Solidity, Sepolia testnet, OpenZeppelin
- **Deployment**: Vercel (frontend), Render (backend)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+, Python 3.9+, Git, MetaMask
- Supabase account (free tier)

### Setup (10 minutes)

```bash
# 1. Run setup script
bash setup.sh  # or setup.bat on Windows

# 2. Configure Supabase
# - Create project at supabase.com
# - Run data/schema.sql in SQL Editor
# - Update .env files with credentials

# 3. Load sample data
cd data
python load_data.py

# 4. Start backend
cd ../backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python -m uvicorn main:app --reload

# 5. Start frontend (new terminal)
cd frontend
npm run dev

# 6. Deploy smart contract (optional for full functionality)
# See contracts/README.md and VAULT_LINKING_GUIDE.md
```

**Detailed guides:**
- [QUICKSTART.md](QUICKSTART.md) - Complete local setup
- [DEPLOYMENT.md](DEPLOYMENT.md) - Production deployment
- [VAULT_LINKING_GUIDE.md](VAULT_LINKING_GUIDE.md) - Link vaults to blockchain

## 🔧 Recent Changes (v2.0)

### Critical Fixes
- ✅ Fixed blockchain ↔ database ID mismatch
- ✅ Implemented geographic flood filtering (only nearby seeds affected)
- ✅ Fixed funding progress tracking (never decreases)
- ✅ Separated vault input states (independent fields)
- ✅ Improved blockchain → backend sync

See [REFACTOR_SUMMARY.md](REFACTOR_SUMMARY.md) for complete details.

## 🧪 Testing

See [REFACTOR_TESTING.md](REFACTOR_TESTING.md) for comprehensive test checklist.

Quick test:
```bash
cd backend
python test_api.py
```

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [START_HERE.md](START_HERE.md) | Entry point for new users |
| [README.md](README.md) | This file - project overview |
| [QUICKSTART.md](QUICKSTART.md) | 10-minute local setup |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production deployment guide |
| [DEMO_SCRIPT.md](DEMO_SCRIPT.md) | 2-minute presentation script |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical deep dive |
| [REFACTOR_SUMMARY.md](REFACTOR_SUMMARY.md) | v2.0 changes and fixes |
| [REFACTOR_TESTING.md](REFACTOR_TESTING.md) | Test checklist |
| [VAULT_LINKING_GUIDE.md](VAULT_LINKING_GUIDE.md) | Link vaults to blockchain |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Common issues and solutions |
| [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md) | Submission checklist |

## 🎬 Demo Script (2 minutes)

1. **Show Map** (15s): Pan across North India, show seed markers and vault locations
2. **Trigger Flood Alert** (30s): Click "Simulate Flood" → Select district → Watch risk scores increase
3. **Evacuate Seeds** (20s): Click high-risk seeds → Click "Evacuate" → See event logged
4. **Fund Vault** (45s): Connect MetaMask → Select vault → Fund with 0.01 ETH → Show progress bar update
5. **Show Events** (10s): Display event log with all activities

## 📦 Deployment

### Backend to Render

1. Create account at [render.com](https://render.com)
2. New Web Service → Connect GitHub repo
3. Build: `pip install -r requirements.txt`
4. Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables
6. Deploy

### Frontend to Vercel

1. Create account at [vercel.com](https://vercel.com)
2. Import GitHub repo
3. Framework: Vite
4. Root: `frontend`
5. Add environment variables
6. Deploy

## 📊 Sample Data

- 50 seed entries with GPS coordinates across North India
- 10 vault locations with funding goals
- 5 flood-prone districts (GeoJSON)
- Realistic resilience traits and oral histories

## 🔗 Links

- [Live Demo](#) (Add after deployment)
- [Contract on Sepolia](#) (Add after deployment)
- [API Docs](http://localhost:8000/docs)

## 📝 License

MIT - Built for hackathon demonstration purposes
