# 🚀 Deployment Guide

Complete step-by-step guide to deploy the Bio-Cultural Seed Vault system.

## Prerequisites

- GitHub account
- Supabase account (free tier)
- Render account (free tier)
- Vercel account (free tier)
- MetaMask wallet with Sepolia testnet ETH

## Part 1: Database Setup (Supabase)

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign in with GitHub
4. Click "New project"
5. Fill in:
   - Name: `seed-vault`
   - Database Password: (generate strong password)
   - Region: Choose closest to you
6. Click "Create new project"
7. Wait 2-3 minutes for provisioning

### 1.2 Run Database Schema

1. In Supabase dashboard, click "SQL Editor" (left sidebar)
2. Click "New query"
3. Copy entire contents of `data/schema.sql`
4. Paste into query editor
5. Click "Run" (or press Ctrl+Enter)
6. Verify success message

### 1.3 Get API Credentials

1. Click "Settings" (gear icon, left sidebar)
2. Click "API" in settings menu
3. Copy these values:
   - Project URL (e.g., `https://xxxxx.supabase.co`)
   - `anon` `public` key (long string starting with `eyJ...`)
4. Save these for later

### 1.4 Load Sample Data

1. On your local machine, navigate to `seed-vault/data/`
2. Create `.env` file:
   ```
   SUPABASE_URL=your_project_url
   SUPABASE_KEY=your_anon_key
   ```
3. Install Python dependencies:
   ```bash
   pip install supabase python-dotenv
   ```
4. Run data loader:
   ```bash
   python load_data.py
   ```
5. Verify in Supabase: Table Editor → seeds (should show 50 rows)

## Part 2: Backend Deployment (Render)

### 2.1 Prepare Repository

1. Push your code to GitHub:
   ```bash
   cd seed-vault
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/seed-vault.git
   git push -u origin main
   ```

### 2.2 Deploy to Render

1. Go to [render.com](https://render.com)
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - Name: `seed-vault-api`
   - Region: Choose closest
   - Branch: `main`
   - Root Directory: `backend`
   - Runtime: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Click "Advanced" → Add Environment Variables:
   - `SUPABASE_URL`: (your Supabase URL)
   - `SUPABASE_KEY`: (your Supabase anon key)
7. Select "Free" plan
8. Click "Create Web Service"
9. Wait 5-10 minutes for deployment
10. Copy your service URL (e.g., `https://seed-vault-api.onrender.com`)

### 2.3 Test Backend

Visit: `https://your-service.onrender.com/docs`

You should see FastAPI interactive documentation.

## Part 3: Smart Contract Deployment (Remix + Sepolia)

### 3.1 Get Sepolia Test ETH

1. Open MetaMask
2. Switch to Sepolia Test Network
3. Copy your wallet address
4. Visit [sepoliafaucet.com](https://sepoliafaucet.com)
5. Paste address and request ETH
6. Wait 1-2 minutes for confirmation

### 3.2 Deploy Contract

1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create new file: `SeedVault.sol`
3. Copy contents from `contracts/SeedVault.sol`
4. Paste into Remix
5. Go to "Solidity Compiler" tab
6. Select compiler: `0.8.20`
7. Click "Compile SeedVault.sol"
8. Go to "Deploy & Run Transactions" tab
9. Environment: Select "Injected Provider - MetaMask"
10. MetaMask will prompt → Confirm connection
11. Ensure "Sepolia" is selected in MetaMask
12. Contract: Select "SeedVault"
13. Click "Deploy"
14. Confirm transaction in MetaMask
15. Wait 30-60 seconds
16. Copy deployed contract address (starts with `0x...`)

### 3.3 Create Sample Vaults (Optional)

In Remix, under deployed contract:

1. Expand `createVault` function
2. Fill in:
   - `_name`: "Test Vault"
   - `_communityWallet`: (your MetaMask address)
   - `_fundingGoal`: 1000000000000000000 (1 ETH in wei)
3. Click "transact"
4. Confirm in MetaMask
5. Repeat for 2-3 vaults

## Part 4: Frontend Deployment (Vercel)

### 4.1 Configure Environment

1. In your local `frontend/` directory
2. Create `.env` file:
   ```
   VITE_API_URL=https://your-render-service.onrender.com
   VITE_CONTRACT_ADDRESS=0xYourContractAddress
   ```
3. Commit and push:
   ```bash
   git add .
   git commit -m "Add environment config"
   git push
   ```

### 4.2 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: `Vite`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add Environment Variables:
   - `VITE_API_URL`: (your Render backend URL)
   - `VITE_CONTRACT_ADDRESS`: (your deployed contract address)
7. Click "Deploy"
8. Wait 2-3 minutes
9. Copy your deployment URL (e.g., `https://seed-vault.vercel.app`)

### 4.3 Test Frontend

1. Visit your Vercel URL
2. You should see the map with seed markers
3. Connect MetaMask (ensure Sepolia network)
4. Try triggering a flood alert
5. Try funding a vault

## Part 5: Verification Checklist

- [ ] Supabase: 50 seeds and 10 vaults visible in Table Editor
- [ ] Backend: `/docs` endpoint shows API documentation
- [ ] Backend: `/seeds` returns JSON array
- [ ] Contract: Visible on [Sepolia Etherscan](https://sepolia.etherscan.io)
- [ ] Frontend: Map loads with markers
- [ ] Frontend: MetaMask connects successfully
- [ ] Frontend: Flood alert increases risk scores
- [ ] Frontend: Vault funding works (test with 0.01 ETH)
- [ ] Frontend: Events log shows activities

## Troubleshooting

### Backend Issues

**Error: "Connection refused"**
- Check Supabase credentials in Render environment variables
- Verify Supabase project is active

**Error: "Module not found"**
- Check `requirements.txt` is in `backend/` directory
- Verify build command in Render

### Frontend Issues

**Error: "Failed to fetch"**
- Check VITE_API_URL is correct (no trailing slash)
- Verify backend is deployed and running
- Check CORS is enabled in backend

**MetaMask Issues**
- Ensure Sepolia network is selected
- Verify you have test ETH
- Check contract address is correct

**Map Not Loading**
- Check browser console for errors
- Verify Leaflet CSS is loaded
- Clear browser cache

### Smart Contract Issues

**Transaction Fails**
- Ensure sufficient Sepolia ETH for gas
- Check you're on Sepolia network
- Verify contract address is correct

**Can't Find Contract**
- Copy address from Remix deployment
- Check on Sepolia Etherscan
- Ensure contract was deployed successfully

## Free Tier Limits

- **Supabase**: 500MB database, 2GB bandwidth/month
- **Render**: 750 hours/month (enough for 1 service)
- **Vercel**: 100GB bandwidth/month, unlimited deployments
- **Sepolia**: Unlimited (testnet)

## Next Steps

1. Customize seed data for your region
2. Add more vault locations
3. Implement NFT certificates (optional)
4. Add user authentication
5. Create mobile-responsive design improvements
6. Add data export features

## Support

- Supabase Docs: https://supabase.com/docs
- Render Docs: https://render.com/docs
- Vercel Docs: https://vercel.com/docs
- Remix IDE: https://remix.ethereum.org
- Sepolia Faucet: https://sepoliafaucet.com
