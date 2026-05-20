import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { destinations } from '../../data/destinations'
import Rating from '../common/Rating'

export default function SavedPlaces({ favorites = [], onRemove }) {
  const navigate = useNavigate()

  if (!favorites.length) {
    return (
      <div className="dash-section">
        <h2 className="dash-section__header"><Heart size={20} /> Saved Destinations</h2>
        <div className="dash-empty">
          <div className="dash-empty__icon">❤️</div>
          <p>No saved places — explore destinations and save your favorites!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dash-section">
      <h2 className="dash-section__header"><Heart size={20} /> Saved Destinations</h2>
      <div className="saved-places">
        {favorites.map(fav => {
          const dest = destinations.find(d => d.id === fav.destination_id)
          if (!dest) return null
          return (
            <div key={fav.id} className="saved-place" onClick={() => navigate(`/explore/${dest.id}`)}>
              <button className="saved-place__heart" onClick={e => { e.stopPropagation(); onRemove?.(fav.id) }}>
                <Heart size={14} fill="#EF4444" />
              </button>
              <img src={dest.image} alt={dest.name} loading="lazy" />
              <div className="saved-place__body">
                <div className="saved-place__name">{dest.name}</div>
                <Rating value={dest.rating} size="sm" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
