import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Star, Shield, Calendar } from 'lucide-react'
import { destinations } from '../data/destinations'
import { entryFees } from '../data/entryFees'
import { safetyData } from '../data/safety'
import { crowdData } from '../data/crowd'
import { getWikiSummary } from '../utils/wikiApi'
import { usePlaces } from '../hooks/usePlaces'
import PageWrapper from '../components/layout/PageWrapper'
import CategoryFilter, { filterByCategory } from '../components/explorer/CategoryFilter'
import AttractionCard from '../components/explorer/AttractionCard'
import AttractionDetail from '../components/explorer/AttractionDetail'
import NearbyPlaces from '../components/explorer/NearbyPlaces'
import '../styles/explorer.css'
import SafetyBadge from '../components/safety/SafetyBadge'
import CrowdIndicator from '../components/crowd/CrowdIndicator'

const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export default function ExplorerPage() {
  const { destinationId } = useParams()
  const dest = destinations.find(d => d.id === destinationId)
  const [category, setCategory] = useState('all')
  const [wikiDesc, setWikiDesc] = useState('')
  const [selectedPlace, setSelectedPlace] = useState(null)

  const lat = dest?.coords?.[0]
  const lng = dest?.coords?.[1]
  const { places, loading } = usePlaces(lat, lng, 'tourist_attraction', !!dest)

  const fees = entryFees[destinationId] || []
  const safety = safetyData[destinationId]
  const crowd = crowdData[destinationId]
  const bestMonths = crowd?.peakMonths?.map(m => monthNames[m - 1]).join(', ') || ''

  useEffect(() => {
    if (dest?.name) {
      getWikiSummary(dest.name).then(data => setWikiDesc(data.extractShort))
    }
  }, [dest?.name])

  const filtered = filterByCategory(places, category)

  const matchFee = (place) => {
    return fees.find(f => place.name?.toLowerCase().includes(f.name.toLowerCase())) || undefined
  }

  if (!dest) {
    return <PageWrapper title="Not Found"><p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-12)' }}>Destination not found.</p></PageWrapper>
  }

  return (
    <PageWrapper title={`Explore ${dest.name}`}>
      {/* Hero Banner */}
      <div className="dest-header">
        <img className="dest-header__img" src={dest.image} alt={dest.name} />
        <div className="dest-header__overlay" />
        <div className="dest-header__content">
          <h1>{dest.name}</h1>
          <div className="dest-header__state">{dest.state}</div>
          {wikiDesc && <div className="dest-header__desc">{wikiDesc}</div>}
          <div className="dest-header__stats">
            <div className="dest-header__stat"><Star size={14} /> {dest.rating} Rating</div>
            {safety && <div className="dest-header__stat"><Shield size={14} /> {safety.level}</div>}
            {bestMonths && <div className="dest-header__stat"><Calendar size={14} /> Best: {bestMonths}</div>}
          </div>
        </div>
      </div>

      {/* Safety & Crowd */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-4)', flexWrap: 'wrap' }}>
        <SafetyBadge destinationId={destinationId} />
        <CrowdIndicator destinationId={destinationId} compact />
      </div>

      {/* Category Filter */}
      <CategoryFilter activeCategory={category} onChange={setCategory} />

      {/* Attractions Grid */}
      {loading ? (
        <div className="attractions-grid">
          {[...Array(6)].map((_, i) => <div key={i} className="skeleton skeleton--card" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="attractions-grid">
          {filtered.map(place => (
            <AttractionCard
              key={place.placeId}
              place={place}
              entryFee={matchFee(place)}
              onClick={() => setSelectedPlace(place)}
            />
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-8)' }}>
          No attractions found for this category. Try "All" to see everything.
        </p>
      )}

      {/* Detail Modal */}
      <AttractionDetail
        placeId={selectedPlace?.placeId}
        destinationId={destinationId}
        isOpen={!!selectedPlace}
        onClose={() => setSelectedPlace(null)}
      />

      {/* Nearby Places */}
      {dest && <NearbyPlaces lat={lat} lng={lng} />}
    </PageWrapper>
  )
}
