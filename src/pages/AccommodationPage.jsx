import { useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { Bed } from 'lucide-react'
import { destinations } from '../data/destinations'
import { usePlaces } from '../hooks/usePlaces'
import PageWrapper from '../components/layout/PageWrapper'
import HotelCard from '../components/accommodation/HotelCard'
import HotelFilter from '../components/accommodation/HotelFilter'
import AccommodationSummary from '../components/accommodation/AccommodationSummary'
import AttractionDetail from '../components/explorer/AttractionDetail'
import '../styles/explorer.css'

const defaultFilters = { price: 'all', rating: '0', sort: 'rating' }

export default function AccommodationPage() {
  const { destinationId } = useParams()
  const dest = destinations.find(d => d.id === destinationId)
  const [filters, setFilters] = useState(defaultFilters)
  const [selectedHotel, setSelectedHotel] = useState(null)

  const lat = dest?.coords?.[0]
  const lng = dest?.coords?.[1]
  const { places, loading } = usePlaces(lat, lng, 'lodging', !!dest)

  const filtered = useMemo(() => {
    let result = [...places]

    // Price filter
    if (filters.price !== 'all') {
      const level = parseInt(filters.price)
      result = result.filter(p => p.priceLevel === level || p.priceLevel === undefined)
    }

    // Rating filter
    const minRating = parseFloat(filters.rating)
    if (minRating > 0) {
      result = result.filter(p => (p.rating || 0) >= minRating)
    }

    // Sort
    if (filters.sort === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0))
    } else if (filters.sort === 'price-asc') {
      result.sort((a, b) => (a.priceLevel || 0) - (b.priceLevel || 0))
    } else if (filters.sort === 'price-desc') {
      result.sort((a, b) => (b.priceLevel || 0) - (a.priceLevel || 0))
    }

    return result
  }, [places, filters])

  if (!dest) {
    return <PageWrapper title="Not Found"><p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-12)' }}>Destination not found.</p></PageWrapper>
  }

  return (
    <PageWrapper title={`Stay in ${dest.name}`}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <Bed size={24} /> Stay in {dest.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          Find the perfect place to stay in {dest.name}
        </p>
      </div>

      <div className="accom-layout">
        {/* Filter Sidebar */}
        <div>
          <HotelFilter
            filters={filters}
            onChange={setFilters}
            onClear={() => setFilters(defaultFilters)}
          />
          <div style={{ marginTop: 'var(--space-5)' }}>
            <AccommodationSummary />
          </div>
        </div>

        {/* Hotels Grid */}
        <div>
          {loading ? (
            <div className="attractions-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton--card" />)}
            </div>
          ) : filtered.length > 0 ? (
            <div className="attractions-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {filtered.map(place => (
                <HotelCard
                  key={place.placeId}
                  place={place}
                  onViewDetails={() => setSelectedHotel(place)}
                />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: 'var(--space-8)' }}>
              No hotels match your filters. Try adjusting your criteria.
            </p>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <AttractionDetail
        placeId={selectedHotel?.placeId}
        destinationId={destinationId}
        isOpen={!!selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </PageWrapper>
  )
}
