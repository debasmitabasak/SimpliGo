import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { Star, Shield, Calendar, MapPin as MapPinIcon, Route, X } from 'lucide-react'
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer } from '@react-google-maps/api'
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
  const [selectedPlaces, setSelectedPlaces] = useState([])
  const [showRouteMap, setShowRouteMap] = useState(false)
  const [routeDirections, setRouteDirections] = useState(null)

  const { isLoaded: mapsLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places', 'directions']
  })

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

  const togglePlaceSelection = useCallback((place) => {
    setSelectedPlaces(prev => {
      const exists = prev.find(p => p.placeId === place.placeId)
      if (exists) return prev.filter(p => p.placeId !== place.placeId)
      if (prev.length >= 8) return prev // max 8 waypoints
      return [...prev, place]
    })
  }, [])

  const calculateRoute = useCallback(() => {
    if (!window.google || selectedPlaces.length < 2) return
    setShowRouteMap(true)

    setTimeout(() => {
      document.querySelector('.route-map-container')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 300)

    const getCoords = (p) => ({
      lat: p.location?.lat ?? p.lat,
      lng: p.location?.lng ?? p.lng
    })

    const directionsService = new window.google.maps.DirectionsService()
    const origin = getCoords(selectedPlaces[0])
    const destination = getCoords(selectedPlaces[selectedPlaces.length - 1])
    const waypoints = selectedPlaces.slice(1, -1).map(p => ({
      location: getCoords(p),
      stopover: true
    }))

    directionsService.route({
      origin,
      destination,
      waypoints,
      travelMode: window.google.maps.TravelMode.DRIVING,
      optimizeWaypoints: true
    }, (result, status) => {
      if (status === 'OK') setRouteDirections(result)
    })
  }, [selectedPlaces])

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
              selectable={true}
              selected={selectedPlaces.some(p => p.placeId === place.placeId)}
              onToggleSelect={togglePlaceSelection}
            />
          ))}
        </div>
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 'var(--space-8)' }}>
          No attractions found for this category. Try "All" to see everything.
        </p>
      )}

      {/* Selected Places Panel */}
      {selectedPlaces.length > 0 && (
        <div className="route-panel">
          <div className="route-panel__header">
            <h3><Route size={18} /> Selected Places ({selectedPlaces.length})</h3>
            <button className="route-panel__close" onClick={() => { setSelectedPlaces([]); setShowRouteMap(false); setRouteDirections(null) }}>
              <X size={16} />
            </button>
          </div>
          <div className="route-panel__list">
            {selectedPlaces.map((p, i) => (
              <div key={p.placeId} className="route-panel__item">
                <span className="route-panel__number">{i + 1}</span>
                <span className="route-panel__name">{p.name}</span>
                <button className="route-panel__remove" onClick={() => togglePlaceSelection(p)}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
          {selectedPlaces.length >= 2 && (
            <button
              className="btn btn--primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-3)' }}
              onClick={calculateRoute}
            >
              <Route size={16} /> Show Route on Map
            </button>
          )}
        </div>
      )}

      {/* Route Map */}
      {showRouteMap && mapsLoaded && (
        <div style={{ marginTop: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
          <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Route size={20} /> Your Route
          </h3>
          <div className="route-map-container">
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              center={{ lat: selectedPlaces[0]?.location?.lat ?? selectedPlaces[0]?.lat ?? lat, lng: selectedPlaces[0]?.location?.lng ?? selectedPlaces[0]?.lng ?? lng }}
              zoom={12}
              options={{
                fullscreenControl: true,
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false
              }}
            >
              {routeDirections && <DirectionsRenderer directions={routeDirections} options={{ polylineOptions: { strokeColor: '#0d9488', strokeWeight: 4 } }} />}
              {!routeDirections && selectedPlaces.map((p, i) => (
                <Marker key={p.placeId} position={{ lat: p.location?.lat ?? p.lat, lng: p.location?.lng ?? p.lng }} label={{ text: String(i + 1), color: '#fff', fontWeight: 'bold' }} />
              ))}
            </GoogleMap>
          </div>
        </div>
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
