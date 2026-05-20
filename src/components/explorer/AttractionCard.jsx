import { MapPin } from 'lucide-react'
import Badge from '../common/Badge'
import Rating from '../common/Rating'
import { getCategoryForTypes, getCategoryLabel } from './CategoryFilter'

export default function AttractionCard({ place, entryFee, onClick }) {
  const category = getCategoryForTypes(place.types)
  const photo = place.photos?.[0]

  return (
    <div className="attr-card" onClick={() => onClick?.(place)}>
      <div style={{ position: 'relative' }}>
        {photo
          ? <img className="attr-card__img" src={photo} alt={place.name} loading="lazy" />
          : <div className="attr-card__img-placeholder">📍</div>
        }
        {category !== 'all' && (
          <div className="attr-card__badge">
            <Badge variant="primary">{getCategoryLabel(category)}</Badge>
          </div>
        )}
      </div>
      <div className="attr-card__body">
        <div className="attr-card__name">{place.name}</div>
        <div className="attr-card__rating">
          <Rating value={place.rating} count={place.userRatingsTotal} />
        </div>
        <div className="attr-card__fee">
          {entryFee
            ? `₹${entryFee.indianFee} (Indian) / ₹${entryFee.foreignerFee} (Foreign)`
            : entryFee === null ? 'Free Entry' : 'Fee info N/A'}
        </div>
        <div className="attr-card__vicinity">
          <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />{place.vicinity}
        </div>
        <div className="attr-card__footer">
          {place.openNow !== null && (
            <Badge variant={place.openNow ? 'success' : 'danger'}>
              {place.openNow ? 'Open Now' : 'Closed'}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
