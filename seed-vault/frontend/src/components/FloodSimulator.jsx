import { useState } from 'react'

const DISTRICTS = [
  'Dehradun',
  'Patna',
  'Varanasi',
  'Haridwar',
  'Lucknow'
]

function FloodSimulator({ onFloodAlert }) {
  const [selectedDistrict, setSelectedDistrict] = useState(DISTRICTS[0])
  const [simulating, setSimulating] = useState(false)

  const handleSimulate = async () => {
    setSimulating(true)
    await onFloodAlert(selectedDistrict)
    setTimeout(() => setSimulating(false), 1000)
  }

  return (
    <div className="p-4 border-b">
      <h2 className="text-lg font-bold mb-3 text-red-700">🌊 Flood Simulator</h2>
      
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Select District</label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
          >
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSimulate}
          disabled={simulating}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold disabled:opacity-50 transition"
        >
          {simulating ? 'Simulating...' : '⚠️ Trigger Flood Alert'}
        </button>

        <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
          <p className="font-semibold mb-1">What happens:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Risk scores increase for nearby seeds</li>
            <li>Map markers update in real-time</li>
            <li>Event logged in system</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default FloodSimulator
