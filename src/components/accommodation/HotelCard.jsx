import Badge from '../common/Badge'
import Rating from '../common/Rating'
import Button from '../common/Button'
import { ExternalLink } from 'lucide-react'

const priceLabels = { 0: '₹', 1: '₹', 2: '₹₹', 3: '₹₹₹', 4: '₹₹₹₹' }

function getHotelType(types = []) {
  if (types.includes('resort')) return 'Resort'
  if (types.includes('guest_house')) return 'Guest House'
  if (types.includes('hostel')) return 'Hostel'
  return 'Hotel'
}

export default function HotelCard({ place, onViewDetails }) {
  const photo = place.photos?.[0]
  const type = getHotelType(place.types)
  const price = priceLabels[place.priceLevel] || ''

  return (
    <div className="hotel-card">
      {photo
        ? <img className="hotel-card__img" src={photo} alt={place.name} loading="lazy" />
        : <div className="hotel-card__img" style={{ background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🏨</div>
      }
      <div className="hotel-card__body">
        <span className="hotel-card__type">{type}</span>
        <div className="hotel-card__name">{place.name}</div>
        <Rating value={place.rating} count={place.userRatingsTotal} size="sm" />
        <div className="hotel-card__meta">
          {price && <span style={{ color: 'var(--primary)', fontWeight: 'var(--fw-semibold)' }}>{price}</span>}
          {place.openNow !== null && (
            <Badge variant={place.openNow ? 'success' : 'danger'} size="sm">
              {place.openNow ? 'Available' : 'Unavailable'}
            </Badge>
          )}
        </div>
        {place.vicinity && (
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {place.vicinity}
          </div>
        )}
        <div style={{ marginTop: 'var(--space-3)' }}>
          <Button variant="ghost" size="sm" icon={ExternalLink} iconPosition="right" onClick={() => onViewDetails?.(place)}>
            View Details
          </Button>
        </div>
      </div>
    </div>
  )
}
