import { useState } from 'react'
import { ethers } from 'ethers'

function WalletConnect({ walletAddress, setWalletAddress }) {
  const [connecting, setConnecting] = useState(false)

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('Please install MetaMask to use this feature!')
      return
    }

    try {
      setConnecting(true)
      const provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      
      // Check if on Sepolia
      const network = await provider.getNetwork()
      if (network.chainId !== 11155111n) {
        alert('Please switch to Sepolia testnet in MetaMask')
        setConnecting(false)
        return
      }

      setWalletAddress(accounts[0])
      setConnecting(false)
    } catch (error) {
      console.error('Error connecting wallet:', error)
      alert('Failed to connect wallet')
      setConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setWalletAddress(null)
  }

  if (walletAddress) {
    return (
      <div className="flex items-center gap-3">
        <div className="bg-green-600 px-4 py-2 rounded-lg">
          <p className="text-xs text-green-100">Connected</p>
          <p className="text-sm font-mono">
            {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
          </p>
        </div>
        <button
          onClick={disconnectWallet}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={connectWallet}
      disabled={connecting}
      className="px-6 py-2 bg-white text-green-700 hover:bg-green-50 rounded-lg font-semibold disabled:opacity-50"
    >
      {connecting ? 'Connecting...' : 'Connect MetaMask'}
    </button>
  )
}

export default WalletConnect
