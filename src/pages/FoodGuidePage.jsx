import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { UtensilsCrossed } from 'lucide-react'
import { destinations } from '../data/destinations'
import { localFood } from '../data/localFood'
import { usePlaces } from '../hooks/usePlaces'
import PageWrapper from '../components/layout/PageWrapper'
import MustTrySection from '../components/food/MustTrySection'
import FoodCard from '../components/food/FoodCard'
import '../styles/explorer.css'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: '🟢 Veg Only' },
  { id: 'nonveg', label: '🔴 Non-Veg' },
  { id: 'cafe', label: '☕ Cafes' }
]

export default function FoodGuidePage() {
  const { destinationId } = useParams()
  const dest = destinations.find(d => d.id === destinationId)
  const [activeFilter, setActiveFilter] = useState('all')

  const lat = dest?.coords?.[0]
  const lng = dest?.coords?.[1]
  const { places: restaurants, loading: loadingRest } = usePlaces(lat, lng, 'restaurant', !!dest)
  const { places: cafes, loading: loadingCafe } = usePlaces(lat, lng, 'cafe', !!dest)

  if (!dest) {
    return <PageWrapper title="Not Found"><p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-12)' }}>Destination not found.</p></PageWrapper>
  }

  // Filter local food based on veg/nonveg
  const allLocalFood = localFood[destinationId] || []
  const filteredLocal = activeFilter === 'veg'
    ? allLocalFood.filter(d => d.type === 'veg')
    : activeFilter === 'nonveg'
    ? allLocalFood.filter(d => d.type === 'non-veg')
    : allLocalFood

  return (
    <PageWrapper title={`Food Guide — ${dest.name}`}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <UtensilsCrossed size={24} /> Food Guide — {dest.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          Discover the best food {dest.name} has to offer
        </p>
      </div>

      {/* Filter Pills */}
      <div className="category-filter" style={{ justifyContent: 'center' }}>
        {filters.map(f => (
          <button
            key={f.id}
            className={`category-pill ${activeFilter === f.id ? 'category-pill--active' : ''}`}
            onClick={() => setActiveFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Must Try Section */}
      {activeFilter !== 'cafe' && <MustTrySection destinationId={destinationId} />}

      {/* Restaurants */}
      {activeFilter !== 'cafe' && (
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h2 style={{ marginBottom: 'var(--space-5)' }}>🍴 Popular Restaurants</h2>
          {loadingRest ? (
            <div className="attractions-grid">
              {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton--card" />)}
            </div>
          ) : (
            <div className="attractions-grid">
              {restaurants.map(place => <FoodCard key={place.placeId} place={place} />)}
            </div>
          )}
        </div>
      )}

      {/* Cafes */}
      {(activeFilter === 'all' || activeFilter === 'cafe') && (
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h2 style={{ marginBottom: 'var(--space-5)' }}>☕ Cafes & Tea Houses</h2>
          {loadingCafe ? (
            <div className="attractions-grid">
              {[...Array(3)].map((_, i) => <div key={i} className="skeleton skeleton--card" />)}
            </div>
          ) : (
            <div className="attractions-grid">
              {cafes.map(place => <FoodCard key={place.placeId} place={place} />)}
            </div>
          )}
        </div>
      )}

      {/* Daily Food Budget */}
      <div className="budget-estimate">
        <h3>🧾 Estimated Daily Food Budget</h3>
        <div className="budget-estimate__row">
          <span>₹ Budget</span>
          <strong>₹500/day</strong>
        </div>
        <div className="budget-estimate__row">
          <span>₹₹ Standard</span>
          <strong>₹1,000/day</strong>
        </div>
        <div className="budget-estimate__row">
          <span>₹₹₹ Premium</span>
          <strong>₹2,500/day</strong>
        </div>
      </div>
    </PageWrapper>
  )
}
