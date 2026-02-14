import { useState, useEffect } from 'react'
import MapDashboard from './components/MapDashboard'
import VaultPanel from './components/VaultPanel'
import SeedList from './components/SeedList'
import FloodSimulator from './components/FloodSimulator'
import EventLog from './components/EventLog'
import WalletConnect from './components/WalletConnect'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [seeds, setSeeds] = useState([])
  const [vaults, setVaults] = useState([])
  const [events, setEvents] = useState([])
  const [walletAddress, setWalletAddress] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      const [seedsRes, vaultsRes, eventsRes] = await Promise.all([
        axios.get(`${API_URL}/seeds`),
        axios.get(`${API_URL}/vaults`),
        axios.get(`${API_URL}/events?limit=20`)
      ])
      
      setSeeds(seedsRes.data)
      setVaults(vaultsRes.data)
      setEvents(eventsRes.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 10000) // Refresh every 10s
    return () => clearInterval(interval)
  }, [])

  const handleFloodAlert = async (district) => {
    try {
      await axios.post(`${API_URL}/flood-alert/${district}`)
      await fetchData()
    } catch (error) {
      console.error('Error triggering flood alert:', error)
    }
  }

  const handleEvacuate = async (seedId) => {
    try {
      await axios.post(`${API_URL}/evacuate-seed/${seedId}`)
      await fetchData()
    } catch (error) {
      console.error('Error evacuating seed:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-xl">Loading Seed Vault System...</div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-green-700 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">🌾 Bio-Cultural Seed Vault</h1>
            <p className="text-sm text-green-100">Flood-Resilient Seed Banking System</p>
          </div>
          <WalletConnect 
            walletAddress={walletAddress}
            setWalletAddress={setWalletAddress}
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-80 bg-white border-r overflow-y-auto">
          <FloodSimulator onFloodAlert={handleFloodAlert} />
          <SeedList seeds={seeds} onEvacuate={handleEvacuate} />
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapDashboard seeds={seeds} vaults={vaults} />
        </div>

        {/* Right Sidebar */}
        <div className="w-96 bg-white border-l overflow-y-auto">
          <VaultPanel 
            vaults={vaults} 
            walletAddress={walletAddress}
            onFundingComplete={fetchData}
          />
          <EventLog events={events} />
        </div>
      </div>
    </div>
  )
}

export default App
