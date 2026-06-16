import { MapPin, Star, CheckCircle2, Circle } from 'lucide-react'
import Rating from '../common/Rating'
import Badge from '../common/Badge'

export default function AttractionCard({ place, entryFee, onClick, selectable, selected, onToggleSelect }) {
  const handleSelect = (e) => {
    e.stopPropagation()
    onToggleSelect?.(place)
  }

  return (
    <div className={`attr-card ${selected ? 'attr-card--selected' : ''}`} onClick={onClick}>
      <div style={{ position: 'relative' }}>
        {(place.photoUrl || place.photos?.[0]) ? (
          <img className="attr-card__img" src={place.photoUrl || place.photos[0]} alt={place.name} loading="lazy" />
        ) : (
          <div className="attr-card__img-placeholder"><MapPin size={32} /></div>
        )}
        {selectable && (
          <button
            className="attr-card__select-btn"
            onClick={handleSelect}
            aria-label={selected ? 'Deselect place' : 'Select place'}
          >
            {selected ? <CheckCircle2 size={22} /> : <Circle size={22} />}
          </button>
        )}
        {entryFee && (
          <div className="attr-card__badge">
            <Badge variant="info" size="sm">₹{entryFee.indianFee}</Badge>
          </div>
        )}
      </div>
      <div className="attr-card__body">
        <div className="attr-card__name">{place.name}</div>
        <div className="attr-card__rating"><Rating value={place.rating} count={place.userRatingsTotal} size="sm" /></div>
        {entryFee && <div className="attr-card__fee">₹{entryFee.indianFee} (Indian) / ₹{entryFee.foreignerFee} (Foreign)</div>}
        <div className="attr-card__vicinity">{place.vicinity}</div>
      </div>
    </div>
  )
}
