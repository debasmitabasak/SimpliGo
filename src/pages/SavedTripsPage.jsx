import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, GitCompareArrows, Trash2, Eye, Heart, MapPin } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTrip } from '../context/TripContext'
import { supabase } from '../lib/supabase'
import { destinations } from '../data/destinations'
import { formatDate } from '../utils/dateUtils'
import PageWrapper from '../components/layout/PageWrapper'
import Tabs from '../components/common/Tabs'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import Rating from '../components/common/Rating'
import Modal from '../components/common/Modal'
import '../styles/dashboard.css'

export default function SavedTripsPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { trips, fetchUserTrips, deleteTrip } = useTrip()
  const [favorites, setFavorites] = useState([])
  const [compareMode, setCompareMode] = useState(false)
  const [selected, setSelected] = useState([])
  const [showCompare, setShowCompare] = useState(false)

  useEffect(() => {
    if (user?.id) {
      fetchUserTrips(user.id)
      fetchFavorites()
    }
  }, [user?.id])

  const fetchFavorites = async () => {
    try {
      const { data } = await supabase.from('favorites').select('*').eq('user_id', user.id)
      setFavorites(data || [])
    } catch { setFavorites([]) }
  }

  const handleDelete = async (tripId) => {
    if (window.confirm('Delete this trip?')) await deleteTrip(tripId)
  }

  const handleRemoveFav = async (favId) => {
    try { await supabase.from('favorites').delete().eq('id', favId) } catch {}
    setFavorites(prev => prev.filter(f => f.id !== favId))
  }

  const toggleSelect = (tripId) => {
    setSelected(prev => prev.includes(tripId) ? prev.filter(id => id !== tripId) : prev.length < 2 ? [...prev, tripId] : prev)
  }

  const getStatus = (trip) => {
    const now = new Date()
    const start = new Date(trip.start_date)
    const end = new Date(trip.end_date)
    if (now < start) return { label: 'Upcoming', variant: 'info' }
    if (now <= end) return { label: 'Ongoing', variant: 'success' }
    return { label: 'Completed', variant: 'secondary' }
  }

  const compareTrips = selected.length === 2 ? selected.map(id => trips.find(t => t.id === id)).filter(Boolean) : []

  const myTripsTab = (
    <div>
      <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
        <Button variant={compareMode ? 'primary' : 'outline'} size="sm" icon={GitCompareArrows} onClick={() => { setCompareMode(!compareMode); setSelected([]) }}>
          {compareMode ? 'Cancel Compare' : 'Compare Trips'}
        </Button>
        {compareMode && selected.length === 2 && (
          <Button variant="accent" size="sm" onClick={() => setShowCompare(true)}>Compare Selected</Button>
        )}
      </div>

      {trips.length === 0 ? (
        <div className="dash-empty">
          <div className="dash-empty__icon">🗺️</div>
          <p>No trips yet — plan your first adventure!</p>
          <Button variant="accent" onClick={() => navigate('/plan')}>Plan a Trip</Button>
        </div>
      ) : (
        trips.map(trip => {
          const dest = destinations.find(d => d.id === trip.destination)
          const status = getStatus(trip)
          const isSelected = selected.includes(trip.id)
          return (
            <div key={trip.id} className="trip-list-card" style={isSelected ? { borderColor: 'var(--primary)', borderWidth: 2 } : {}}>
              {compareMode && (
                <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(trip.id)} style={{ alignSelf: 'center', width: 18, height: 18, accentColor: 'var(--primary)' }} />
              )}
              <img className="trip-list-card__img" src={dest?.image || ''} alt={dest?.name} />
              <div className="trip-list-card__body">
                <div className="trip-list-card__name">{dest?.name || trip.destination}</div>
                <div className="trip-list-card__meta">
                  <span>📅 {formatDate(trip.start_date)} — {formatDate(trip.end_date)}</span>
                  <span>👥 {trip.travelers}</span>
                  <span>💰 ₹{(trip.estimated_budget || 0).toLocaleString()}</span>
                  <Badge variant={status.variant} size="sm">{status.label}</Badge>
                </div>
              </div>
              <div className="trip-list-card__actions">
                <Button variant="ghost" size="sm" icon={Eye} onClick={() => navigate(`/trip/${trip.id}`)}>View</Button>
                <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(trip.id)} style={{ color: 'var(--danger)' }} />
              </div>
            </div>
          )
        })
      )}

      {/* Compare Modal */}
      <Modal isOpen={showCompare} onClose={() => setShowCompare(false)} title="Compare Trips" size="large">
        {compareTrips.length === 2 && (
          <div className="compare-grid">
            {compareTrips.map(trip => {
              const dest = destinations.find(d => d.id === trip.destination)
              return (
                <div key={trip.id} className="compare-col">
                  <h3 style={{ marginBottom: 'var(--space-3)' }}>{dest?.name}</h3>
                  <div className="compare-row"><span>Dates</span><span>{formatDate(trip.start_date)} — {formatDate(trip.end_date)}</span></div>
                  <div className="compare-row"><span>Travelers</span><span>{trip.travelers}</span></div>
                  <div className="compare-row"><span>Budget Tier</span><span>{trip.budget_tier}</span></div>
                  <div className="compare-row"><span>Budget</span><span className={trip.estimated_budget <= compareTrips.find(t => t.id !== trip.id)?.estimated_budget ? 'compare-highlight' : ''}>₹{(trip.estimated_budget || 0).toLocaleString()}</span></div>
                  <div className="compare-row"><span>Travel Type</span><span>{trip.travel_type}</span></div>
                </div>
              )
            })}
          </div>
        )}
      </Modal>
    </div>
  )

  // Combine favorites with saved trips to show in Favorite Destinations
  const savedTrips = trips.filter(t => t.is_saved)
  const savedDestinationIds = new Set([
    ...favorites.map(f => f.destination_id),
    ...savedTrips.map(t => t.destination)
  ])

  const favoritesTab = (
    <div>
      {savedDestinationIds.size === 0 ? (
        <div className="dash-empty">
          <div className="dash-empty__icon">❤️</div>
          <p>No favorites — save trips or explore destinations you love!</p>
          <Button variant="accent" onClick={() => navigate('/plan')}>Plan a Trip</Button>
        </div>
      ) : (
        <div className="attractions-grid">
          {[...savedDestinationIds].map(destId => {
            const dest = destinations.find(d => d.id === destId)
            if (!dest) return null
            const fav = favorites.find(f => f.destination_id === destId)
            return (
              <div key={destId} className="attr-card" onClick={() => navigate(`/explore/${dest.id}`)}>
                <div style={{ position: 'relative' }}>
                  <img className="attr-card__img" src={dest.image} alt={dest.name} />
                  {fav && (
                    <button className="saved-place__heart" onClick={e => { e.stopPropagation(); handleRemoveFav(fav.id) }}>
                      <Heart size={14} fill="#EF4444" />
                    </button>
                  )}
                </div>
                <div className="attr-card__body">
                  <div className="attr-card__name">{dest.name}</div>
                  <Rating value={dest.rating} size="sm" />
                  <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-3)' }}>
                    <Button variant="ghost" size="sm" icon={MapPin} onClick={e => { e.stopPropagation(); navigate('/plan') }}>Plan Trip</Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )

  const tabs = [
    { label: 'My Trips', icon: <Bookmark size={16} />, content: myTripsTab },
    { label: 'Favorite Destinations', icon: <Heart size={16} />, content: favoritesTab }
  ]

  return (
    <PageWrapper title="My Trips & Favorites">
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <Bookmark size={24} /> My Trips & Favorites
        </h1>
      </div>
      <Tabs tabs={tabs} defaultIndex={0} />
    </PageWrapper>
  )
}
