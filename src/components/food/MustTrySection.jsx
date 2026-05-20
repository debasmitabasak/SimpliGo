import { localFood } from '../../data/localFood'
import { destinations } from '../../data/destinations'
import { UtensilsCrossed } from 'lucide-react'

export default function MustTrySection({ destinationId }) {
  const dishes = localFood[destinationId]?.filter(d => d.mustTry) || []
  const dest = destinations.find(d => d.id === destinationId)

  if (!dishes.length) return null

  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <h2 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
        <UtensilsCrossed size={22} /> Must Try in {dest?.name || destinationId}
      </h2>
      <div className="musttry-grid">
        {dishes.map((dish, i) => (
          <div key={i} className="musttry-card">
            <div className="musttry-card__header">
              <span className="musttry-card__name">{dish.name}</span>
              <span className={`musttry-card__type ${dish.type === 'veg' ? 'musttry-card__type--veg' : 'musttry-card__type--nonveg'}`}>
                {dish.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}
              </span>
            </div>
            <div className="musttry-card__desc">{dish.description}</div>
            <div className="musttry-card__cost">~₹{dish.estimatedCost}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
