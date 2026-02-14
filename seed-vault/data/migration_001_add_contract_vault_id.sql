-- Migration: Add contract_vault_id to vaults table
-- Run this if you already have data in your vaults table

ALTER TABLE vaults ADD COLUMN IF NOT EXISTS contract_vault_id INTEGER;

-- For existing vaults, you can manually set contract_vault_id
-- after creating them in the smart contract, or delete and recreate them
