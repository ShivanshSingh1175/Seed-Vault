# 🧪 Refactor Testing Checklist

Critical tests to verify all fixes are working correctly.

---

## 🔴 Critical Fixes Testing

### FIX 1: Smart Contract ↔ Database ID Mismatch

#### Database Schema
- [ ] Run migration: `data/migration_001_add_contract_vault_id.sql`
- [ ] Verify column exists: `SELECT contract_vault_id FROM vaults LIMIT 1;`
- [ ] Column should be INTEGER and nullable

#### Smart Contract Deployment
1. Deploy new contract with `balance` field
2. Create test vault in Remix:
   ```solidity
   createVault("Test Vault", YOUR_WALLET_ADDRESS, 1000000000000000000)
   // Returns vaultId: 0
   ```
3. Update Supabase vault record:
   ```sql
   UPDATE vaults 
   SET contract_vault_id = 0 
   WHERE name = 'Dehradun Community Vault';
   ```

#### Frontend Integration
- [ ] VaultCard shows warning if `contract_vault_id` is NULL
- [ ] Funding uses `vault.contract_vault_id` not array index
- [ ] Transaction succeeds with correct vault ID
- [ ] Backend receives correct vault UUID

**Test Command:**
```javascript
// In browser console after connecting wallet
console.log('Vault:', vault)
console.log('Contract Vault ID:', vault.contract_vault_id)
// Should be a number (0, 1, 2...) not undefined
```

---

### FIX 2: Geographic Flood Alert Filtering

#### Test Dehradun Alert (50km radius)
```bash
curl -X POST http://localhost:8000/flood-alert/Dehradun
```

**Expected Response:**
```json
{
  "message": "Flood alert triggered for Dehradun",
  "affected_seeds": 5-10,  // Not all 50 seeds
  "district": "Dehradun",
  "radius_km": 50
}
```

#### Verify Geographic Filtering
1. Check seeds near Dehradun (30.3165, 78.0322):
   - Basmati Rice (Dehradun) - SHOULD be affected
   - Wheat (Delhi) - MIGHT be affected (within 200km)
   - Millet (Bihar) - should NOT be affected (>500km away)

2. Query affected seeds:
   ```sql
   SELECT name, gps_lat, gps_lng, risk_score 
   FROM seeds 
   WHERE risk_score > 0 
   ORDER BY risk_score DESC;
   ```

3. Verify only nearby seeds have increased risk scores

#### Test Different Districts
- [ ] Dehradun: Affects ~5-10 seeds
- [ ] Patna: Affects ~5-10 seeds (different set)
- [ ] Lucknow: Affects ~5-10 seeds (different set)

**Manual Verification:**
- Open map after flood alert
- Only markers near selected district should be red/orange
- Distant markers should remain green

---

### FIX 3: Funding Progress Never Decreases

#### Smart Contract Testing (Remix)

1. **Fund a vault:**
   ```solidity
   fundVault(0) // Send 0.1 ETH
   ```

2. **Check vault state:**
   ```solidity
   getVault(0)
   // Returns: (name, wallet, goal, raised, balance, createdAt)
   // raised should be 0.1 ETH
   // balance should be 0.1 ETH
   ```

3. **Withdraw funds (as community wallet):**
   ```solidity
   withdrawFunds(0, 50000000000000000) // 0.05 ETH
   ```

4. **Check vault state again:**
   ```solidity
   getVault(0)
   // raised should STILL be 0.1 ETH (unchanged)
   // balance should be 0.05 ETH (decreased)
   ```

#### Frontend Testing
- [ ] Fund vault with 0.01 ETH
- [ ] Progress bar increases
- [ ] Refresh page - progress bar stays same
- [ ] Fund again with 0.01 ETH
- [ ] Progress bar increases further
- [ ] Progress percentage = (raised / goal) * 100

**Critical Test:**
```
Initial: 0 ETH raised, 0% progress
Fund 0.5 ETH: 0.5 ETH raised, 50% progress
Fund 0.3 ETH: 0.8 ETH raised, 80% progress
Withdraw 0.4 ETH: 0.8 ETH raised, 80% progress (UNCHANGED)
```

---

### FIX 4: Independent Vault Input Fields

#### Test Multiple Vaults
1. Open application
2. Scroll to vault panel
3. Type "0.05" in first vault's input field
4. Type "0.10" in second vault's input field
5. Type "0.15" in third vault's input field

**Expected Behavior:**
- [ ] Each input field maintains its own value
- [ ] Changing one field doesn't affect others
- [ ] Funding one vault doesn't reset other inputs

**Bug Reproduction (Old Code):**
- Type "0.05" in first vault
- Type "0.10" in second vault
- First vault now shows "0.10" ❌

**Fixed Behavior:**
- Type "0.05" in first vault
- Type "0.10" in second vault
- First vault still shows "0.05" ✅

---

### FIX 5: Blockchain → Backend Sync

#### Test Funding Flow
1. Connect MetaMask
2. Select vault with `contract_vault_id` set
3. Enter amount: 0.01 ETH
4. Click "Fund"
5. Approve in MetaMask
6. Wait for confirmation

**Expected Flow:**
```
1. Frontend calls contract.fundVault()
2. MetaMask prompts user
3. User approves
4. Transaction sent to blockchain
5. Frontend waits for tx.wait()
6. Transaction confirmed (30-60s)
7. Frontend calls /fund-vault/{id} with tx_hash
8. Backend updates database
9. Frontend refreshes data
10. Progress bar updates
```

**Verify:**
- [ ] Transaction appears on Sepolia Etherscan
- [ ] Event log shows funding event with tx_hash
- [ ] Database vault.raised increases
- [ ] Progress bar updates
- [ ] No errors in console

**Test Error Handling:**
- [ ] Reject transaction in MetaMask → Shows error, doesn't update DB
- [ ] Network error → Shows error, can retry
- [ ] Backend down → Transaction succeeds, DB update fails (acceptable for MVP)

---

## 🟡 Performance Testing

### N+1 Query Problem

#### Before Fix (Slow)
```python
# Updates each seed individually
for seed_id in affected_seed_ids:
    supabase.table("seeds").update({"risk_score": new_risk}).eq("id", seed_id).execute()
# 50 seeds = 50 database queries
```

#### After Fix (Still Acceptable for MVP)
```python
# Still loops but only updates affected seeds
for seed_id in affected_seed_ids:  # Only 5-10 seeds
    supabase.table("seeds").update({"risk_score": new_risk}).eq("id", seed_id).execute()
# 5-10 seeds = 5-10 database queries (acceptable)
```

#### Performance Test
1. Trigger flood alert
2. Measure response time
3. Should complete in < 2 seconds

**Acceptable for MVP:**
- 5-10 queries for affected seeds
- Total time < 2 seconds
- No need for complex batch updates

---

## 🎯 Integration Testing

### End-to-End Funding Test

1. **Setup:**
   - Backend running
   - Frontend running
   - MetaMask connected to Sepolia
   - Wallet has 0.1 ETH
   - Contract deployed
   - At least one vault has `contract_vault_id` set

2. **Execute:**
   ```
   1. Open http://localhost:5173
   2. Connect MetaMask
   3. Find vault with contract_vault_id
   4. Enter 0.01 ETH
   5. Click "Fund"
   6. Approve in MetaMask
   7. Wait for confirmation
   ```

3. **Verify:**
   - [ ] Transaction on Sepolia Etherscan
   - [ ] Event log shows funding event
   - [ ] Progress bar increased
   - [ ] Database updated:
     ```sql
     SELECT raised FROM vaults WHERE contract_vault_id = 0;
     ```
   - [ ] Smart contract updated:
     ```solidity
     getVault(0) // Check raised and balance
     ```

### End-to-End Flood Alert Test

1. **Setup:**
   - Backend running
   - Frontend running
   - Seeds loaded in database

2. **Execute:**
   ```
   1. Open http://localhost:5173
   2. Note seed marker colors
   3. Click "Trigger Flood Alert"
   4. Select "Dehradun"
   5. Click confirm
   6. Wait 2 seconds
   ```

3. **Verify:**
   - [ ] Only seeds near Dehradun turn red/orange
   - [ ] Distant seeds stay green
   - [ ] Event log shows flood alert
   - [ ] Seed list re-sorts by risk
   - [ ] Database updated:
     ```sql
     SELECT name, risk_score FROM seeds WHERE risk_score > 0;
     ```

---

## 🐛 Regression Testing

### Ensure Nothing Broke

- [ ] Map still loads with all markers
- [ ] Seed popups still show details
- [ ] Vault popups still show details
- [ ] Wallet connection still works
- [ ] Seed evacuation still works
- [ ] Event log still updates
- [ ] All API endpoints still respond

### Browser Console Checks

**Should have NO errors:**
- [ ] No React errors
- [ ] No network errors (except expected 404s)
- [ ] No Ethers.js errors
- [ ] No Leaflet errors

**Expected warnings (OK):**
- "Contract not deployed" if VITE_CONTRACT_ADDRESS not set
- "Vault not linked" if contract_vault_id is NULL

---

## 📋 Deployment Testing

### After Deploying to Production

1. **Backend (Render):**
   - [ ] /docs endpoint works
   - [ ] /seeds returns data
   - [ ] /vaults returns data
   - [ ] /flood-alert works
   - [ ] CORS allows frontend origin

2. **Frontend (Vercel):**
   - [ ] Map loads
   - [ ] API calls work
   - [ ] MetaMask connects
   - [ ] No console errors

3. **Smart Contract (Sepolia):**
   - [ ] Visible on Etherscan
   - [ ] Can call functions
   - [ ] Events emit correctly

---

## ✅ Final Checklist

Before marking as complete:

- [ ] All 5 critical fixes implemented
- [ ] Database migration run
- [ ] Smart contract redeployed
- [ ] Frontend updated
- [ ] Backend updated
- [ ] All tests pass
- [ ] No console errors
- [ ] Demo script still works
- [ ] Documentation updated

---

## 🚨 Known Limitations (Acceptable for MVP)

1. **N+1 Queries:** Still loops through affected seeds, but only 5-10 instead of 50
2. **Manual Vault Linking:** Must manually set `contract_vault_id` after creating on-chain
3. **No Event Listeners:** Frontend doesn't listen to blockchain events (uses polling)
4. **No Optimistic Updates:** Waits for blockchain confirmation before updating UI
5. **Single Backend Instance:** No load balancing or caching

These are acceptable for a hackathon MVP and don't affect core functionality.

---

## 📞 If Tests Fail

1. Check browser console for errors
2. Check backend logs
3. Check Supabase logs
4. Check Sepolia Etherscan for transactions
5. Verify environment variables
6. Review TROUBLESHOOTING.md

---

**Testing Status: Ready for validation** ✅
