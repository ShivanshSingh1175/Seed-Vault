import { useState } from 'react'

function SeedList({ seeds, onEvacuate }) {
  const [evacuating, setEvacuating] = useState(null)

  const handleEvacuate = async (seedId) => {
    setEvacuating(seedId)
    await onEvacuate(seedId)
    setTimeout(() => setEvacuating(null), 1000)
  }

  // Sort by risk score descending
  const sortedSeeds = [...seeds].sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0))

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-3">🌱 Seed Inventory</h2>
      
      <div className="text-sm text-gray-600 mb-3">
        Total Seeds: {seeds.length} | High Risk: {seeds.filter(s => s.risk_score > 0.7).length}
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {sortedSeeds.slice(0, 15).map((seed) => (
          <div
            key={seed.id}
            className={`p-3 rounded-lg border-2 ${
              seed.risk_score > 0.7
                ? 'border-red-300 bg-red-50'
                : seed.risk_score > 0.4
                ? 'border-orange-300 bg-orange-50'
                : 'border-green-300 bg-green-50'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-sm">{seed.name}</h3>
                <p className="text-xs text-gray-600">{seed.variety}</p>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold">
                  Resilience: {seed.resilience_score?.toFixed(2)}
                </div>
                <div
                  className={`text-xs font-bold ${
                    seed.risk_score > 0.7
                      ? 'text-red-600'
                      : seed.risk_score > 0.4
                      ? 'text-orange-600'
                      : 'text-green-600'
                  }`}
                >
                  Risk: {seed.risk_score?.toFixed(2)}
                </div>
              </div>
            </div>

            {seed.risk_score > 0.5 && (
              <button
                onClick={() => handleEvacuate(seed.id)}
                disabled={evacuating === seed.id}
                className="w-full px-3 py-1 bg-orange-600 hover:bg-orange-700 text-white text-xs rounded font-semibold disabled:opacity-50"
              >
                {evacuating === seed.id ? 'Evacuating...' : '🚨 Evacuate Seed'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SeedList
