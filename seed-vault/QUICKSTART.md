# ⚡ Quick Start Guide

Get the Bio-Cultural Seed Vault running locally in 10 minutes.

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Git
- MetaMask browser extension

## Step 1: Clone & Setup (2 min)

```bash
# Clone the repository
git clone <your-repo-url>
cd seed-vault

# Or if you're already in the directory
cd seed-vault
```

## Step 2: Database Setup (3 min)

### 2.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up
2. Create new project (takes 2 minutes to provision)
3. Go to SQL Editor and run `data/schema.sql`
4. Go to Settings > API and copy:
   - Project URL
   - `anon` public key

### 2.2 Load Sample Data

```bash
cd data

# Create .env file
echo "SUPABASE_URL=your_url_here" > .env
echo "SUPABASE_KEY=your_key_here" >> .env

# Install dependencies and load data
pip install supabase python-dotenv
python load_data.py

cd ..
```

## Step 3: Backend Setup (2 min)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "SUPABASE_URL=your_url_here" > .env
echo "SUPABASE_KEY=your_key_here" >> .env

# Run backend
python -m uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`

Test it: Open `http://localhost:8000/docs` in browser

## Step 4: Frontend Setup (2 min)

Open a NEW terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:8000" > .env
echo "VITE_CONTRACT_ADDRESS=0xYourContractAddressHere" >> .env

# Run frontend
npm run dev
```

Frontend runs at `http://localhost:5173`

## Step 5: Smart Contract (Optional, 5 min)

For full functionality, deploy the smart contract:

1. Get Sepolia ETH from [sepoliafaucet.com](https://sepoliafaucet.com)
2. Open [remix.ethereum.org](https://remix.ethereum.org)
3. Copy `contracts/SeedVault.sol` into Remix
4. Compile with Solidity 0.8.20
5. Deploy to Sepolia via MetaMask
6. Copy contract address
7. Update `frontend/.env` with contract address
8. Restart frontend

## Step 6: Test the System (1 min)

1. Open `http://localhost:5173`
2. You should see a map with seed markers
3. Try clicking "Trigger Flood Alert"
4. Watch risk scores increase
5. Connect MetaMask (if contract deployed)
6. Try funding a vault

## Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.9+)
- Verify Supabase credentials in `.env`
- Check if port 8000 is already in use

### Frontend won't start
- Check Node version: `node --version` (need 18+)
- Delete `node_modules` and run `npm install` again
- Check if port 5173 is already in use

### Map not loading
- Check browser console for errors
- Verify backend is running at `http://localhost:8000`
- Try clearing browser cache

### No data showing
- Verify `load_data.py` ran successfully
- Check Supabase Table Editor for data
- Verify backend can connect to Supabase

## What's Next?

- Read `DEPLOYMENT.md` for production deployment
- Read `DEMO_SCRIPT.md` for presentation tips
- Customize seed data in `data/seeds.csv`
- Add your own vault locations

## Quick Commands Reference

```bash
# Start backend
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python -m uvicorn main:app --reload

# Start frontend
cd frontend
npm run dev

# Load data
cd data
python load_data.py

# Build frontend for production
cd frontend
npm run build
```

## Architecture Overview

```
┌─────────────┐
│   Browser   │
│  (React +   │
│   Leaflet)  │
└──────┬──────┘
       │
       ├─────────────┐
       │             │
       ▼             ▼
┌─────────────┐ ┌──────────────┐
│   FastAPI   │ │   MetaMask   │
│   Backend   │ │   (Web3)     │
└──────┬──────┘ └──────┬───────┘
       │               │
       ▼               ▼
┌─────────────┐ ┌──────────────┐
│  Supabase   │ │   Sepolia    │
│ (PostgreSQL)│ │  (Ethereum)  │
└─────────────┘ └──────────────┘
```

## Need Help?

- Check `README.md` for full documentation
- Check `DEPLOYMENT.md` for deployment issues
- Open an issue on GitHub
- Check browser console for errors
- Check backend logs for API errors

Happy hacking! 🚀
