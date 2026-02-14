# Smart Contract Deployment Guide

## Prerequisites

1. MetaMask wallet installed
2. Sepolia testnet ETH (get from [Sepolia Faucet](https://sepoliafaucet.com/))
3. Remix IDE access

## Important Changes in v2

### New Features
- **Separate `raised` and `balance` fields**: `raised` tracks cumulative donations (never decreases), `balance` tracks withdrawable amount
- **Proper withdrawal logic**: Withdrawals only decrease `balance`, not `raised`
- **Progress tracking**: Funding progress is always accurate and never decreases

### Breaking Changes
- `getVault()` now returns 6 values instead of 5 (added `balance`)
- Frontend must use `vault.contract_vault_id` from database, not array index

## Deployment Steps

### 1. Open Remix IDE

Go to [https://remix.ethereum.org](https://remix.ethereum.org)

### 2. Create Contract File

1. In File Explorer, create new file: `SeedVault.sol`
2. Copy contents from `SeedVault.sol` in this directory
3. Paste into Remix

### 3. Install OpenZeppelin

1. In Remix, go to File Explorer
2. Create `.deps` folder if not exists
3. Remix will auto-import OpenZeppelin contracts when you compile

### 4. Compile Contract

1. Go to "Solidity Compiler" tab (left sidebar)
2. Select compiler version: `0.8.20` or higher
3. Click "Compile SeedVault.sol"
4. Verify no errors

### 5. Deploy to Sepolia

1. Go to "Deploy & Run Transactions" tab
2. Environment: Select "Injected Provider - MetaMask"
3. MetaMask will prompt - select Sepolia network
4. Confirm connection
5. Contract: Select "SeedVault"
6. Click "Deploy"
7. Confirm transaction in MetaMask
8. Wait for deployment (30-60 seconds)

### 6. Copy Contract Address

1. After deployment, expand deployed contract
2. Copy contract address (starts with 0x...)
3. Save this address - you'll need it for frontend

### 7. Link Vaults to Database

After creating vaults on-chain, you must link them to your database:

1. Note the vault IDs returned (0, 1, 2, ...)
2. Update Supabase:
   ```sql
   UPDATE vaults 
   SET contract_vault_id = 0 
   WHERE name = 'Dehradun Community Vault';
   ```
3. Repeat for each vault you created

See [VAULT_LINKING_GUIDE.md](../VAULT_LINKING_GUIDE.md) for detailed instructions.

### 8. Get Contract ABI

1. In Remix, go to "Solidity Compiler" tab
2. Scroll down to "Compilation Details"
3. Click "ABI" button
4. Copy the JSON array
5. Save to `frontend/src/contracts/SeedVault.json`

## Contract Functions

### Owner Functions (Only Contract Deployer)

- `createVault(name, communityWallet, fundingGoal)` - Create new vault

### Public Functions

- `fundVault(vaultId)` - Send ETH to fund a vault (payable)
- `getVault(vaultId)` - Get vault details
- `getFundingProgress(vaultId)` - Get funding percentage
- `getContribution(vaultId, address)` - Get contributor amount

### Community Wallet Functions

- `withdrawFunds(vaultId, amount)` - Withdraw raised funds

## Testing on Remix

Before deploying, test locally:

1. Environment: "Remix VM (Shanghai)"
2. Deploy contract
3. Test `createVault`:
   - name: "Test Vault"
   - communityWallet: any address
   - fundingGoal: 1000000000000000000 (1 ETH in wei)
4. Test `fundVault`:
   - vaultId: 0
   - Value: 0.1 ETH
5. Check `getVault(0)` to verify

## Sepolia Testnet Info

- Network Name: Sepolia
- RPC URL: https://sepolia.infura.io/v3/YOUR-PROJECT-ID
- Chain ID: 11155111
- Currency Symbol: ETH
- Block Explorer: https://sepolia.etherscan.io

## Get Test ETH

1. [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
2. [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)
3. [Chainlink Faucet](https://faucets.chain.link/sepolia)

## Verify Contract (Optional)

1. Go to [Sepolia Etherscan](https://sepolia.etherscan.io)
2. Search your contract address
3. Click "Contract" tab
4. Click "Verify and Publish"
5. Follow verification wizard

## Frontend Integration

After deployment, update `frontend/.env`:

```
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

The ABI is already included in the frontend code.
