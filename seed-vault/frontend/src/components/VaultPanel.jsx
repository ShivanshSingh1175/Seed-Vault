import { useState } from 'react'
import { ethers } from 'ethers'
import axios from 'axios'

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Updated ABI with balance field
const CONTRACT_ABI = [
  "function fundVault(uint256 _vaultId) external payable",
  "function getVault(uint256 _vaultId) external view returns (string memory name, address communityWallet, uint256 fundingGoal, uint256 raised, uint256 balance, uint256 createdAt)",
  "event VaultFunded(uint256 indexed vaultId, address indexed funder, uint256 amount, uint256 newTotal)"
]

// Individual vault card component with local state
function VaultCard({ vault, walletAddress, onFundingComplete }) {
  const [funding, setFunding] = useState(false)
  const [amount, setAmount] = useState('0.01')

  const handleFund = async () => {
    if (!walletAddress) {
      alert('Please connect your wallet first')
      return
    }

    if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === '0xYourContractAddressHere') {
      alert('Please deploy the smart contract and update VITE_CONTRACT_ADDRESS in .env')
      return
    }

    if (!vault.contract_vault_id && vault.contract_vault_id !== 0) {
      alert('This vault is not linked to a smart contract. Please create it on-chain first.')
      return
    }

    try {
      setFunding(true)

      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer)

      // Use contract_vault_id from database
      const tx = await contract.fundVault(vault.contract_vault_id, {
        value: ethers.parseEther(amount)
      })

      console.log('Transaction sent:', tx.hash)
      
      // Wait for confirmation
      const receipt = await tx.wait()
      console.log('Transaction confirmed:', receipt)

      // Update backend after blockchain confirmation
      await axios.post(`${API_URL}/fund-vault/${vault.id}`, {
        amount: parseFloat(amount),
        tx_hash: tx.hash
      })

      alert(`Successfully funded ${amount} ETH!`)
      onFundingComplete()
      setAmount('0.01') // Reset amount
      setFunding(false)
    } catch (error) {
      console.error('Error funding vault:', error)
      alert('Failed to fund vault: ' + (error.message || 'Unknown error'))
      setFunding(false)
    }
  }

  return (
    <div className="border-2 border-blue-300 rounded-lg p-4 bg-blue-50">
      <h3 className="font-bold text-sm mb-2">{vault.name}</h3>
      
      <div className="space-y-2 text-xs mb-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Goal:</span>
          <span className="font-semibold">{vault.funding_goal} ETH</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Raised:</span>
          <span className="font-semibold text-blue-600">{vault.raised} ETH</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(vault.progress_percent, 100)}%` }}
          ></div>
        </div>
        <p className="text-center font-semibold text-blue-700">
          {vault.progress_percent}% Funded
        </p>
      </div>

      {vault.milestone && (
        <div className="text-xs bg-white p-2 rounded mb-3">
          <span className="font-semibold">Milestone:</span> {vault.milestone}
        </div>
      )}

      {vault.contract_vault_id === null || vault.contract_vault_id === undefined ? (
        <div className="text-xs text-center text-orange-600 bg-orange-50 p-2 rounded">
          ⚠️ Not linked to smart contract
        </div>
      ) : (
        <>
          {walletAddress ? (
            <div className="space-y-2">
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm"
                placeholder="Amount in ETH"
                disabled={funding}
              />
              <button
                onClick={handleFund}
                disabled={funding}
                className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm disabled:opacity-50 transition"
              >
                {funding ? 'Processing...' : `💰 Fund ${amount} ETH`}
              </button>
            </div>
          ) : (
            <div className="text-xs text-center text-gray-600 bg-gray-100 p-2 rounded">
              Connect wallet to fund this vault
            </div>
          )}
        </>
      )}
    </div>
  )
}

function VaultPanel({ vaults, walletAddress, onFundingComplete }) {
  return (
    <div className="p-4 border-b">
      <h2 className="text-lg font-bold mb-3 text-blue-700">🏛️ Seed Vaults</h2>

      <div className="space-y-4">
        {vaults.map((vault) => (
          <VaultCard
            key={vault.id}
            vault={vault}
            walletAddress={walletAddress}
            onFundingComplete={onFundingComplete}
          />
        ))}
      </div>
    </div>
  )
}

export default VaultPanel
