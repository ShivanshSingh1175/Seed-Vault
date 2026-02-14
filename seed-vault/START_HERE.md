# 🚀 START HERE

Welcome to the Bio-Cultural Flood-Resilient Seed Vault!

This is your entry point to the project. Follow this guide to get started quickly.

---

## 📋 What is This?

A full-stack blockchain application that:
- 🗺️ Maps indigenous seed varieties across North India
- 🌊 Simulates flood alerts and risk assessment
- 🧬 Scores seed resilience using trait analysis
- 💰 Enables transparent funding via Ethereum smart contracts
- 📚 Preserves oral histories from farming communities

**Built for hackathons. Demo-ready in 10 minutes.**

---

## ⚡ Quick Start (Choose Your Path)

### Path 1: Just Want to See It? (2 minutes)
1. Check out the [Live Demo](#) (add your URL after deployment)
2. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. Watch the demo video (if available)

### Path 2: Run It Locally (10 minutes)
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Run setup script:
   ```bash
   # Mac/Linux
   bash setup.sh
   
   # Windows
   setup.bat
   ```
3. Follow the on-screen instructions

### Path 3: Deploy to Production (30 minutes)
1. Read [DEPLOYMENT.md](DEPLOYMENT.md)
2. Set up Supabase account
3. Deploy backend to Render
4. Deploy frontend to Vercel
5. Deploy contract to Sepolia

### Path 4: Understand the Architecture (15 minutes)
1. Read [ARCHITECTURE.md](ARCHITECTURE.md)
2. Review [FILES_OVERVIEW.md](FILES_OVERVIEW.md)
3. Check out the code structure

### Path 5: Present at Hackathon (5 minutes)
1. Read [DEMO_SCRIPT.md](DEMO_SCRIPT.md)
2. Review [HACKATHON_CHECKLIST.md](HACKATHON_CHECKLIST.md)
3. Practice the 2-minute demo

---

## 📁 Project Structure

```
seed-vault/
├── 📚 Documentation (12 files)
│   ├── README.md              ← Project overview
│   ├── QUICKSTART.md          ← 10-min setup
│   ├── DEPLOYMENT.md          ← Production deploy
│   ├── DEMO_SCRIPT.md         ← 2-min presentation
│   ├── ARCHITECTURE.md        ← Technical details
│   ├── PROJECT_SUMMARY.md     ← High-level overview
│   ├── HACKATHON_CHECKLIST.md ← Submission checklist
│   ├── TROUBLESHOOTING.md     ← Common issues
│   ├── FILES_OVERVIEW.md      ← File structure
│   └── START_HERE.md          ← This file
│
├── 🎨 Frontend (13 files)
│   ├── src/
│   │   ├── App.jsx            ← Main app
│   │   ├── components/        ← 6 React components
│   │   └── main.jsx           ← Entry point
│   └── package.json           ← Dependencies
│
├── 🔌 Backend (4 files)
│   ├── main.py                ← FastAPI app
│   ├── requirements.txt       ← Python deps
│   └── test_api.py            ← API tests
│
├── ⛓️ Smart Contracts (2 files)
│   ├── SeedVault.sol          ← Main contract
│   └── README.md              ← Deploy guide
│
├── 🗄️ Data (4 files)
│   ├── schema.sql             ← Database schema
│   ├── seeds.csv              ← 50 seed varieties
│   ├── flood_zones.geojson    ← 5 flood zones
│   └── load_data.py           ← Data loader
│
└── 🛠️ Setup Scripts (2 files)
    ├── setup.sh               ← Mac/Linux setup
    └── setup.bat              ← Windows setup
```

**Total: 37 files, ~5,200 lines of code**

---

## 🎯 Key Features

### 1. Interactive Map Dashboard
- Real-time visualization of 50+ seeds
- Color-coded risk levels (green/orange/red)
- Vault locations with funding progress
- Click markers for detailed information

### 2. Flood Alert Simulation
- Select district from dropdown
- Trigger flood alert
- Watch risk scores increase in real-time
- See map markers change color

### 3. Seed Resilience Scoring
- Rule-based algorithm using 4 traits
- Scores from 0.0 to 1.0
- Combined with oral histories
- Displayed on map and in list

### 4. Blockchain Funding
- MetaMask integration
- Smart contract on Sepolia testnet
- Transparent donation tracking
- Real-time progress bars

### 5. Event Logging
- Track all system activities
- Three event types: flood alerts, evacuations, funding
- Transaction hash tracking
- Timestamp display

---

## 🧱 Tech Stack

| Layer | Technology | Why? |
|-------|-----------|------|
| Frontend | React + Vite | Fast, modern |
| Styling | TailwindCSS | Rapid prototyping |
| Maps | Leaflet | Free, no API keys |
| Web3 | Ethers.js | Lightweight |
| Backend | FastAPI | Auto-docs, async |
| Database | Supabase | PostgreSQL + PostGIS |
| Blockchain | Solidity | Industry standard |
| Deployment | Vercel + Render | Free tiers |

---

## 📚 Documentation Guide

### For First-Time Users
1. **START_HERE.md** ← You are here
2. **README.md** - Project overview
3. **QUICKSTART.md** - Get it running

### For Developers
1. **ARCHITECTURE.md** - Technical deep dive
2. **FILES_OVERVIEW.md** - File structure
3. **TROUBLESHOOTING.md** - Common issues

### For Deployment
1. **DEPLOYMENT.md** - Production setup
2. **contracts/README.md** - Contract deployment

### For Presentations
1. **DEMO_SCRIPT.md** - 2-minute demo
2. **PROJECT_SUMMARY.md** - High-level overview
3. **HACKATHON_CHECKLIST.md** - Submission prep

---

## ✅ Prerequisites

Before you start, make sure you have:

- [ ] **Node.js 18+** - [Download](https://nodejs.org)
- [ ] **Python 3.9+** - [Download](https://python.org)
- [ ] **Git** - [Download](https://git-scm.com)
- [ ] **MetaMask** - [Install](https://metamask.io)
- [ ] **Supabase Account** - [Sign up](https://supabase.com)
- [ ] **Code Editor** - VS Code recommended

---

## 🚀 Fastest Path to Demo

```bash
# 1. Setup (2 min)
bash setup.sh  # or setup.bat on Windows

# 2. Configure Supabase (3 min)
# - Create project at supabase.com
# - Run data/schema.sql
# - Update .env files with credentials

# 3. Load Data (1 min)
cd data
python load_data.py

# 4. Start Backend (1 min)
cd ../backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python -m uvicorn main:app --reload

# 5. Start Frontend (1 min)
# In new terminal
cd frontend
npm run dev

# 6. Open Browser (1 min)
# Visit http://localhost:5173

# Total: 10 minutes to working demo!
```

---

## 🎬 Demo in 2 Minutes

1. **Show Map** (15s) - Pan across North India, show markers
2. **Trigger Flood** (30s) - Select district, watch risk scores increase
3. **Evacuate Seeds** (20s) - Click high-risk seed, evacuate
4. **Fund Vault** (45s) - Connect MetaMask, fund with 0.01 ETH
5. **Show Events** (10s) - Display activity log

**Practice this flow before presenting!**

---

## 💰 Cost Breakdown

### Development: $0
- Supabase: Free tier (500MB)
- Render: Free tier (750 hours/month)
- Vercel: Free tier (100GB bandwidth)
- Sepolia: Free testnet ETH

### Production: ~$52/month (if exceeded free tiers)
- Supabase: $25/month
- Render: $7/month
- Vercel: $20/month

**Perfect for hackathons and MVPs!**

---

## 🏆 Hackathon Strengths

### Technical Excellence ✅
- Full-stack working system
- Clean, documented code
- Modern tech stack
- Free tier deployment

### Social Impact ✅
- Addresses climate change
- Preserves cultural heritage
- Empowers communities
- Transparent funding

### Innovation ✅
- Blockchain + GIS combination
- Novel Web3 use case
- Real-world applicability
- Scalable solution

### Presentation ✅
- 2-minute demo ready
- Visual impact (map)
- Clear value proposition
- Live transactions

---

## 🐛 Having Issues?

1. **Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and fixes
2. **Review logs** - Backend terminal, browser console
3. **Test components** - Database, API, frontend separately
4. **Ask for help** - Create GitHub issue with details

---

## 📞 Next Steps

### Immediate (Now)
1. Choose your path above
2. Follow the guide
3. Get it running

### Short-term (Today)
1. Customize seed data
2. Add your own vaults
3. Test all features
4. Practice demo

### Medium-term (This Week)
1. Deploy to production
2. Deploy smart contract
3. Test with real users
4. Prepare presentation

### Long-term (After Hackathon)
1. Add more features
2. Improve performance
3. Scale to more regions
4. Seek partnerships

---

## 🎯 Success Criteria

You'll know you're ready when:

- [ ] Map loads with 50 seed markers
- [ ] Flood alert increases risk scores
- [ ] Seed evacuation works
- [ ] MetaMask connects successfully
- [ ] Vault funding completes
- [ ] Events log shows activities
- [ ] You can demo in under 2 minutes
- [ ] All documentation is read
- [ ] Backup plans are ready

---

## 🙏 Acknowledgments

Built with:
- ❤️ Passion for agricultural biodiversity
- 🌍 Concern for climate change
- 💻 Modern web technologies
- ⛓️ Blockchain innovation
- 📚 Respect for indigenous knowledge

---

## 📄 License

MIT License - Free for educational and commercial use

---

## 🎊 Ready to Start?

Pick your path above and let's go! 🚀

**Recommended first steps:**
1. Read [README.md](README.md) for overview
2. Follow [QUICKSTART.md](QUICKSTART.md) to run locally
3. Review [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for presentation

**Questions?** Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

**Good luck with your hackathon! 🏆**

---

*Last updated: 2024*
*Version: 1.0.0*
*Status: Production Ready ✅*
