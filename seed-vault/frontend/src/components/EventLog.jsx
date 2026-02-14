function EventLog({ events }) {
  const getEventIcon = (type) => {
    switch (type) {
      case 'flood_alert':
        return '🌊'
      case 'evacuate':
        return '🚨'
      case 'funded':
        return '💰'
      default:
        return '📝'
    }
  }

  const getEventColor = (type) => {
    switch (type) {
      case 'flood_alert':
        return 'text-red-600'
      case 'evacuate':
        return 'text-orange-600'
      case 'funded':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-3">📋 Event Log</h2>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {events.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No events yet</p>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs"
            >
              <div className="flex items-start gap-2">
                <span className="text-lg">{getEventIcon(event.type)}</span>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className={`font-semibold ${getEventColor(event.type)}`}>
                      {event.type.replace('_', ' ').toUpperCase()}
                    </span>
                    <span className="text-gray-500">
                      {formatTimestamp(event.timestamp)}
                    </span>
                  </div>
                  
                  {event.details && (
                    <div className="text-gray-700 space-y-1">
                      {event.type === 'flood_alert' && (
                        <>
                          <p>District: {event.details.district}</p>
                          <p>Affected Seeds: {event.details.affected_seeds}</p>
                        </>
                      )}
                      {event.type === 'evacuate' && (
                        <>
                          <p>Seed: {event.details.seed_name}</p>
                          <p>Previous Risk: {event.details.previous_risk?.toFixed(2)}</p>
                        </>
                      )}
                      {event.type === 'funded' && (
                        <>
                          <p>Amount: {event.details.amount} ETH</p>
                          <p>New Total: {event.details.new_total} ETH</p>
                          {event.details.tx_hash && (
                            <p className="font-mono text-xs truncate">
                              TX: {event.details.tx_hash.substring(0, 20)}...
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default EventLog
