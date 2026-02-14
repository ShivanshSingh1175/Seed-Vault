# 🔗 Vault Linking Guide

How to link database vaults to smart contract vaults.

---

## Problem

The database has 10 vaults with UUIDs, but the smart contract uses integer IDs (0, 1, 2...).
We need to link them so the frontend knows which contract vault to fund.

---

## Solution Overview

1. Deploy smart contract
2. Create vaults on-chain (one by one)
3. Update database with `contract_vault_id`
4. Frontend uses `contract_vault_id` when calling contract

---

## Step-by-Step Process

### Step 1: Deploy Smart Contract

1. Open [Remix IDE](https://remix.ethereum.org)
2. Copy updated `contracts/SeedVault.sol`
3. Compile with Solidity 0.8.20
4. Deploy to Sepolia
5. Copy contract address

### Step 2: Create Vaults On-Chain

For each vault in your database, create it on-chain:

#### Get Vault Details from Database

```sql
SELECT id, name, community_wallet, funding_goal 
FROM vaults 
ORDER BY name;
```

#### Create in Remix

For each vault, call `createVault`:

**Example: Dehradun Community Vault**
```solidity
createVault(
  "Dehradun Community Vault",
  "0x0000000000000000000000000000000000000001",
  1000000000000000000  // 1 ETH in wei
)
```

**Returns:** `vaultId: 0`

#### Update Database

```sql
UPDATE vaults 
SET contract_vault_id = 0 
WHERE name = 'Dehradun Community Vault';
```

#### Repeat for All Vaults

| Database Vault Name | Contract Vault ID | SQL Update |
|---------------------|-------------------|------------|
| Dehradun Community Vault | 0 | `UPDATE vaults SET contract_vault_id = 0 WHERE name = 'Dehradun Community Vault';` |
| Bihar Flood-Resilient Vault | 1 | `UPDATE vaults SET contract_vault_id = 1 WHERE name = 'Bihar Flood-Resilient Vault';` |
| Lucknow Heritage Seed Bank | 2 | `UPDATE vaults SET contract_vault_id = 2 WHERE name = 'Lucknow Heritage Seed Bank';` |
| Haridwar Sacred Seed Vault | 3 | `UPDATE vaults SET contract_vault_id = 3 WHERE name = 'Haridwar Sacred Seed Vault';` |
| Jaipur Desert Adaptation Center | 4 | `UPDATE vaults SET contract_vault_id = 4 WHERE name = 'Jaipur Desert Adaptation Center';` |
| Shimla Mountain Seed Preserve | 5 | `UPDATE vaults SET contract_vault_id = 5 WHERE name = 'Shimla Mountain Seed Preserve';` |
| Varanasi Cultural Heritage Vault | 6 | `UPDATE vaults SET contract_vault_id = 6 WHERE name = 'Varanasi Cultural Heritage Vault';` |
| Chandigarh Research Seed Bank | 7 | `UPDATE vaults SET contract_vault_id = 7 WHERE name = 'Chandigarh Research Seed Bank';` |
| Agra Yamuna Basin Vault | 8 | `UPDATE vaults SET contract_vault_id = 8 WHERE name = 'Agra Yamuna Basin Vault';` |
| Bikaner Arid Zone Seed Bank | 9 | `UPDATE vaults SET contract_vault_id = 9 WHERE name = 'Bikaner Arid Zone Seed Bank';` |

---

## Quick Script Method

### Option 1: Manual in Remix + Supabase

1. Create all 10 vaults in Remix (takes 5 minutes)
2. Run SQL updates in Supabase SQL Editor
3. Verify with: `SELECT name, contract_vault_id FROM vaults;`

### Option 2: Automated Script (Advanced)

Create `link_vaults.py`:

```python
from supabase import create_client
import os
from dotenv import load_dotenv

load_dotenv()

supabase = create_client(
    os.getenv("SUPABASE_URL"),
    os.getenv("SUPABASE_KEY")
)

# After creating vaults 0-9 in Remix, run this:
vault_mappings = [
    ("Dehradun Community Vault", 0),
    ("Bihar Flood-Resilient Vault", 1),
    ("Lucknow Heritage Seed Bank", 2),
    ("Haridwar Sacred Seed Vault", 3),
    ("Jaipur Desert Adaptation Center", 4),
    ("Shimla Mountain Seed Preserve", 5),
    ("Varanasi Cultural Heritage Vault", 6),
    ("Chandigarh Research Seed Bank", 7),
    ("Agra Yamuna Basin Vault", 8),
    ("Bikaner Arid Zone Seed Bank", 9),
]

for name, contract_id in vault_mappings:
    supabase.table("vaults").update({
        "contract_vault_id": contract_id
    }).eq("name", name).execute()
    print(f"✅ Linked {name} to contract vault {contract_id}")

print("\n✅ All vaults linked!")
```

Run: `python link_vaults.py`

---

## Verification

### Check Database

```sql
SELECT name, contract_vault_id 
FROM vaults 
ORDER BY contract_vault_id;
```

**Expected:**
```
name                              | contract_vault_id
----------------------------------+------------------
Dehradun Community Vault          | 0
Bihar Flood-Resilient Vault       | 1
Lucknow Heritage Seed Bank        | 2
...
```

### Check Smart Contract

In Remix, call `getVault(0)`:

```solidity
getVault(0)
// Returns: ("Dehradun Community Vault", 0x000...001, 1000000000000000000, 0, 0, timestamp)
```

### Check Frontend

1. Open application
2. Scroll to vault panel
3. Each vault should show:
   - Name
   - Funding goal
   - Input field (if linked)
   - OR "⚠️ Not linked to smart contract" (if not linked)

---

## Testing Funding

### Test with Linked Vault

1. Find vault with `contract_vault_id = 0`
2. Connect MetaMask
3. Enter 0.01 ETH
4. Click "Fund"
5. Approve transaction
6. Wait for confirmation

**Verify:**
- Transaction succeeds
- Progress bar updates
- Event log shows funding
- Sepolia Etherscan shows transaction

### Test with Unlinked Vault

1. Find vault with `contract_vault_id = NULL`
2. Should show: "⚠️ Not linked to smart contract"
3. No input field or fund button

---

## Troubleshooting

### "Vault does not exist" Error

**Problem:** Frontend is calling `fundVault(X)` but vault X doesn't exist on-chain.

**Solution:**
1. Check contract on Etherscan
2. Call `vaultCount()` to see how many vaults exist
3. Ensure `contract_vault_id` is less than `vaultCount`

### "Transaction Reverted" Error

**Problem:** Smart contract rejected the transaction.

**Possible Causes:**
1. Vault doesn't exist on-chain
2. Insufficient gas
3. Contract address wrong
4. Network mismatch (not on Sepolia)

**Solution:**
1. Verify contract address in `.env`
2. Check network in MetaMask
3. Increase gas limit
4. Check contract on Etherscan

### Progress Bar Not Updating

**Problem:** Transaction succeeded but UI doesn't update.

**Solution:**
1. Check browser console for errors
2. Verify backend `/fund-vault` was called
3. Check database: `SELECT raised FROM vaults WHERE contract_vault_id = 0;`
4. Manually refresh page

---

## For Demo/Hackathon

### Quick Setup (Link Just 2-3 Vaults)

For a quick demo, you don't need to link all 10 vaults:

1. Create 2-3 vaults in Remix (IDs 0, 1, 2)
2. Link them in database
3. Use those for demo
4. Other vaults will show "not linked" warning (acceptable)

**Recommended for Demo:**
- Dehradun Community Vault (ID 0)
- Bihar Flood-Resilient Vault (ID 1)
- Lucknow Heritage Seed Bank (ID 2)

This takes 2 minutes and is enough for a working demo.

---

## Production Considerations

For production, you'd want:

1. **Automated Linking:** Create vault on-chain when created in database
2. **Event Listeners:** Listen to `VaultCreated` events and auto-update database
3. **Admin Panel:** UI for creating and linking vaults
4. **Validation:** Ensure vault exists on-chain before allowing funding

But for MVP/hackathon, manual linking is fine.

---

## Summary

**Minimum Steps:**
1. Deploy contract
2. Create 2-3 vaults in Remix
3. Update database with contract IDs
4. Test funding on one vault
5. Demo ready!

**Time Required:** 5-10 minutes

**Result:** Working blockchain funding with proper ID mapping ✅
