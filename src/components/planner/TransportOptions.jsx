import { useState, useMemo } from 'react'
import { getTransportCost } from '../../data/transport'

const modes = [
  { id: 'flight', icon: '✈️', title: 'Flight', tiers: ['budget', 'standard', 'premium'], tierLabels: { budget: 'Economy', standard: 'Premium Economy', premium: 'Business' } },
  { id: 'train', icon: '🚂', title: 'Train', tiers: ['sleeper', 'ac3', 'ac2', 'ac1'], tierLabels: { sleeper: 'Sleeper', ac3: 'AC 3-Tier', ac2: 'AC 2-Tier', ac1: 'AC 1st Class' } },
  { id: 'bus', icon: '🚌', title: 'Bus', tiers: ['ordinary', 'volvo', 'luxury'], tierLabels: { ordinary: 'Ordinary', volvo: 'Volvo AC', luxury: 'Luxury' } }
]

export default function TransportOptions({ sourceId, destinationId, travelers = 2, onSelect }) {
  const [selectedMode, setSelectedMode] = useState('train')
  const [selectedTier, setSelectedTier] = useState('ac3')
  const [roundTrip, setRoundTrip] = useState(true)

  const transport = useMemo(() => getTransportCost(sourceId, destinationId), [sourceId, destinationId])

  const handleSelect = (modeId, tierId) => {
    setSelectedMode(modeId)
    setSelectedTier(tierId)
    const cost = transport?.[modeId]?.[tierId] || 0
    const total = cost * travelers * (roundTrip ? 2 : 1)
    onSelect?.({ mode: modeId, tier: tierId, cost: total, perPerson: cost * (roundTrip ? 2 : 1) })
  }

  if (!transport) {
    return <div className="transport-no-data"><p>🚫 Transport cost estimates are not available for this route.</p><p style={{ marginTop: 'var(--space-2)' }}>You can still plan your trip with custom budget estimates.</p></div>
  }

  return (
    <div>
      <div className="transport-header">
        <h3 style={{ margin: 0 }}>Choose Transport</h3>
        <div className="transport-toggle">
          <span>One-way</span>
          <button
            type="button"
            className={`transport-toggle__switch ${roundTrip ? 'transport-toggle__switch--on' : ''}`}
            onClick={() => setRoundTrip(!roundTrip)}
            aria-label="Toggle round trip"
          />
          <span>Round Trip</span>
        </div>
      </div>

      <div className="transport-grid">
        {modes.map(mode => {
          const modeData = transport[mode.id]
          if (!modeData || !modeData.duration || modeData.duration === 'N/A') return null

          const isSelectedMode = selectedMode === mode.id
          const availableTiers = mode.tiers.filter(t => modeData[t] && modeData[t] > 0)

          if (availableTiers.length === 0) return null

          return (
            <div key={mode.id} className={`transport-card ${isSelectedMode ? 'transport-card--selected' : ''}`} onClick={() => handleSelect(mode.id, availableTiers[0])}>
              <div className="transport-card__header">
                <span className="transport-card__icon">{mode.icon}</span>
                <div>
                  <div className="transport-card__title">{mode.title}</div>
                  <div className="transport-card__duration">{modeData.duration}</div>
                </div>
              </div>
              <div className="transport-card__tiers">
                {availableTiers.map(tier => {
                  const price = modeData[tier]
                  const isSelected = isSelectedMode && selectedTier === tier
                  return (
                    <div
                      key={tier}
                      className={`transport-tier ${isSelected ? 'transport-tier--selected' : ''}`}
                      onClick={(e) => { e.stopPropagation(); handleSelect(mode.id, tier) }}
                    >
                      <span>{mode.tierLabels[tier]}</span>
                      <span>₹{price.toLocaleString()}</span>
                    </div>
                  )
                })}
              </div>
              {isSelectedMode && (
                <div className="transport-card__total">
                  <strong>₹{(modeData[selectedTier] * travelers * (roundTrip ? 2 : 1)).toLocaleString()}</strong>
                  <br />for {travelers} traveler{travelers > 1 ? 's' : ''} {roundTrip ? '(round trip)' : '(one-way)'}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
