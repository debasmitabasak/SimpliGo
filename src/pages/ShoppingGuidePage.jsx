import { useParams } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { destinations } from '../data/destinations'
import { souvenirs } from '../data/souvenirs'
import { usePlaces } from '../hooks/usePlaces'
import PageWrapper from '../components/layout/PageWrapper'
import ShoppingCard from '../components/shopping/ShoppingCard'
import Badge from '../components/common/Badge'
import '../styles/explorer.css'

const categoryColors = { food: 'success', craft: 'primary', textile: 'info', jewelry: 'warning', art: 'accent', spiritual: 'secondary', footwear: 'primary', accessory: 'info', wellness: 'success' }

export default function ShoppingGuidePage() {
  const { destinationId } = useParams()
  const dest = destinations.find(d => d.id === destinationId)

  const lat = dest?.coords?.[0]
  const lng = dest?.coords?.[1]
  const { places, loading } = usePlaces(lat, lng, 'shopping_mall', !!dest)

  const items = souvenirs[destinationId] || []

  if (!dest) {
    return <PageWrapper title="Not Found"><p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-12)' }}>Destination not found.</p></PageWrapper>
  }

  return (
    <PageWrapper title={`Shopping Guide — ${dest.name}`}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <ShoppingBag size={24} /> Shopping Guide — {dest.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          What to buy and where to shop in {dest.name}
        </p>
      </div>

      {/* What to Buy */}
      {items.length > 0 && (
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h2 style={{ marginBottom: 'var(--space-5)' }}>🎁 What to Buy</h2>
          <div className="souvenirs-grid">
            {items.map((item, i) => (
              <div key={i} className="souvenir-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--space-2)' }}>
                  <span className="souvenir-card__name">{item.name}</span>
                  <Badge variant={categoryColors[item.category] || 'primary'} size="sm">{item.category}</Badge>
                </div>
                <div className="souvenir-card__desc">{item.description}</div>
                <div className="souvenir-card__price">₹{item.estimatedPrice}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shopping Areas from Google */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h2 style={{ marginBottom: 'var(--space-5)' }}>🛒 Shopping Areas</h2>
        {loading ? (
          <div className="attractions-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton--card" />)}
          </div>
        ) : places.length > 0 ? (
          <div className="attractions-grid">
            {places.map(place => <ShoppingCard key={place.placeId} place={place} />)}
          </div>
        ) : (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 'var(--space-6)' }}>
            Shopping area data is currently unavailable. Check back later.
          </p>
        )}
      </div>

      {/* Shopping Budget */}
      <div className="budget-estimate">
        <h3>🧾 Estimated Shopping Budget</h3>
        <div className="budget-estimate__row">
          <span>₹ Budget</span>
          <strong>₹500</strong>
        </div>
        <div className="budget-estimate__row">
          <span>₹₹ Standard</span>
          <strong>₹2,000</strong>
        </div>
        <div className="budget-estimate__row">
          <span>₹₹₹ Premium</span>
          <strong>₹5,000</strong>
        </div>
      </div>
    </PageWrapper>
  )
}
