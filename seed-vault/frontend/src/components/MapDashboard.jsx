import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom icons
const seedIcon = (riskScore) => {
  const color = riskScore > 0.7 ? '#ef4444' : riskScore > 0.4 ? '#f59e0b' : '#10b981'
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [20, 20]
  })
}

const vaultIcon = L.divIcon({
  className: 'custom-icon',
  html: '<div style="background-color: #3b82f6; width: 24px; height: 24px; border-radius: 4px; border: 2px solid white;"></div>',
  iconSize: [24, 24]
})

function MapDashboard({ seeds, vaults }) {
  const center = [28.6139, 77.2090] // Delhi center

  return (
    <div className="h-full relative">
      <MapContainer center={center} zoom={6} className="h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Seed Markers */}
        {seeds.map((seed) => (
          <Marker
            key={seed.id}
            position={[seed.gps_lat, seed.gps_lng]}
            icon={seedIcon(seed.risk_score || 0)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{seed.name}</h3>
                <p className="text-sm text-gray-600">{seed.variety}</p>
                <div className="mt-2">
                  <p className="text-xs">
                    <span className="font-semibold">Resilience Score:</span>{' '}
                    {seed.resilience_score?.toFixed(2) || 'N/A'}
                  </p>
                  <p className="text-xs">
                    <span className="font-semibold">Risk Score:</span>{' '}
                    <span className={`font-bold ${
                      seed.risk_score > 0.7 ? 'text-red-600' : 
                      seed.risk_score > 0.4 ? 'text-orange-600' : 
                      'text-green-600'
                    }`}>
                      {seed.risk_score?.toFixed(2) || '0.00'}
                    </span>
                  </p>
                  <p className="text-xs mt-1">
                    <span className="font-semibold">Elevation:</span> {seed.elevation_m}m
                  </p>
                </div>
                {seed.oral_history && (
                  <p className="text-xs mt-2 italic text-gray-700">
                    "{seed.oral_history.substring(0, 100)}..."
                  </p>
                )}
              </div>
            </Popup>
            {seed.risk_score > 0.5 && (
              <Circle
                center={[seed.gps_lat, seed.gps_lng]}
                radius={5000}
                pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.1 }}
              />
            )}
          </Marker>
        ))}

        {/* Vault Markers */}
        {vaults.map((vault) => (
          <Marker
            key={vault.id}
            position={[vault.gps_lat, vault.gps_lng]}
            icon={vaultIcon}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">🏛️ {vault.name}</h3>
                <div className="mt-2">
                  <p className="text-xs">
                    <span className="font-semibold">Goal:</span> {vault.funding_goal} ETH
                  </p>
                  <p className="text-xs">
                    <span className="font-semibold">Raised:</span> {vault.raised} ETH
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${vault.progress_percent}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-center mt-1">{vault.progress_percent}%</p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg z-[1000]">
        <h4 className="font-bold text-sm mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span>Low Risk Seeds</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-500"></div>
            <span>Medium Risk Seeds</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span>High Risk Seeds</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500"></div>
            <span>Seed Vaults</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapDashboard
