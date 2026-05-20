import Badge from '../common/Badge'
import Rating from '../common/Rating'

const priceLabels = { 0: '₹', 1: '₹', 2: '₹₹', 3: '₹₹₹', 4: '₹₹₹₹' }

export default function FoodCard({ place }) {
  const photo = place.photos?.[0]
  const price = priceLabels[place.priceLevel] || ''

  return (
    <div className="food-card">
      {photo
        ? <img className="food-card__img" src={photo} alt={place.name} loading="lazy" />
        : <div className="food-card__img" style={{ background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🍽️</div>
      }
      <div className="food-card__body">
        <div className="food-card__name">{place.name}</div>
        <Rating value={place.rating} count={place.userRatingsTotal} size="sm" />
        <div className="food-card__meta" style={{ marginTop: 'var(--space-2)' }}>
          {price && <span className="food-card__price">{price}</span>}
          {place.openNow !== null && (
            <Badge variant={place.openNow ? 'success' : 'danger'} size="sm">
              {place.openNow ? 'Open' : 'Closed'}
            </Badge>
          )}
        </div>
        {place.vicinity && (
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {place.vicinity}
          </div>
        )}
      </div>
    </div>
  )
}
