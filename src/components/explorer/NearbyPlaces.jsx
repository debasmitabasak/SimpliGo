import { usePlaces } from '../../hooks/usePlaces'
import Rating from '../common/Rating'

export default function NearbyPlaces({ lat, lng, excludePlaceId, limit = 6 }) {
  const { places, loading } = usePlaces(lat, lng, 'tourist_attraction', true)

  const filtered = places
    .filter(p => p.placeId !== excludePlaceId)
    .slice(0, limit)

  if (loading) {
    return (
      <div style={{ marginTop: 'var(--space-8)' }}>
        <h3>You Might Also Like</h3>
        <div className="nearby-scroll">
          {[...Array(4)].map((_, i) => <div key={i} className="skeleton nearby-card" style={{ minWidth: 200, height: 180 }} />)}
        </div>
      </div>
    )
  }

  if (!filtered.length) return null

  return (
    <div style={{ marginTop: 'var(--space-8)' }}>
      <h3 style={{ marginBottom: 'var(--space-4)' }}>You Might Also Like</h3>
      <div className="nearby-scroll">
        {filtered.map(place => (
          <div key={place.placeId} className="nearby-card">
            {place.photos?.[0]
              ? <img src={place.photos[0]} alt={place.name} loading="lazy" />
              : <div style={{ height: 120, background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📍</div>
            }
            <div className="nearby-card__body">
              <div className="nearby-card__name">{place.name}</div>
              <Rating value={place.rating} size="sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
