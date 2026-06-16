import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { CalendarDays, Edit3, Printer, CreditCard, Sparkles, Save } from 'lucide-react'
import { useTrip } from '../context/TripContext'
import { destinations } from '../data/destinations'
import { usePlaces } from '../hooks/usePlaces'
import { generateItinerary } from '../utils/itineraryGenerator'
import { getDaysBetween, formatDate } from '../utils/dateUtils'
import PageWrapper from '../components/layout/PageWrapper'
import TimelineView from '../components/itinerary/TimelineView'
import ItineraryEditor from '../components/itinerary/ItineraryEditor'
import Button from '../components/common/Button'
import Loader from '../components/common/Loader'
import '../styles/itinerary.css'

export default function ItineraryPage() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { activeTrip, updateTrip } = useTrip()

  const [itinerary, setItinerary] = useState(activeTrip?.itinerary || null)
  const [editMode, setEditMode] = useState(false)
  const [generating, setGenerating] = useState(false)

  const trip = activeTrip || location.state?.formData
  const dest = trip ? destinations.find(d => d.id === (trip.destination || trip.destinationId)) : null
  const lat = dest?.coords?.[0]
  const lng = dest?.coords?.[1]
  const { places: attractions } = usePlaces(lat, lng, 'tourist_attraction', !!dest)

  const days = trip ? getDaysBetween(trip.startDate || trip.start_date, trip.endDate || trip.end_date) : 0
  const totalCost = itinerary?.reduce((s, d) => s + d.dailyCost, 0) || 0

  const handleGenerate = () => {
    if (!dest) return
    setGenerating(true)
    setTimeout(() => {
      const result = generateItinerary({
        destinationId: dest.id,
        startDate: trip.startDate || trip.start_date,
        endDate: trip.endDate || trip.end_date,
        interests: trip.interests || [],
        attractions,
        budgetTier: trip.budgetTier || trip.budget_tier || 'standard'
      })
      setItinerary(result)
      setGenerating(false)
    }, 800)
  }

  // Auto-generate itinerary when page loads with trip data
  useEffect(() => {
    if (!itinerary && !generating && dest && attractions.length > 0) {
      handleGenerate()
    }
  }, [attractions, dest])

  const handleRemoveActivity = (dayNum, actId) => {
    setItinerary(prev => prev.map(day => {
      if (day.day !== dayNum) return day
      const acts = day.activities.filter(a => a.id !== actId)
      return { ...day, activities: acts, dailyCost: acts.reduce((s, a) => s + (a.cost || 0), 0) }
    }))
  }

  const handleAddActivity = (activity) => {
    setItinerary(prev => prev.map(day => {
      if (day.day !== activity.day) return day
      const acts = [...day.activities, activity].sort((a, b) => a.time.localeCompare(b.time))
      return { ...day, activities: acts, dailyCost: acts.reduce((s, a) => s + (a.cost || 0), 0) }
    }))
  }

  const handleSave = async () => {
    if (tripId && !tripId.startsWith('local-')) {
      await updateTrip(tripId, { itinerary })
    }
  }

  if (!dest) {
    return (
      <PageWrapper title="Itinerary">
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <p style={{ color: 'var(--text-secondary)' }}>No trip data found. Please plan a trip first.</p>
          <Button variant="primary" onClick={() => navigate('/plan')} style={{ marginTop: 'var(--space-4)' }}>Plan a Trip</Button>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper title={`Itinerary — ${dest.name}`}>
      <div style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
          <CalendarDays size={24} /> Your Itinerary — {dest.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-2)' }}>
          {formatDate(trip.startDate || trip.start_date)} — {formatDate(trip.endDate || trip.end_date)} · {days} days
        </p>
      </div>

      {!itinerary ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          {generating ? (
            <><Loader /><p style={{ marginTop: 'var(--space-4)', color: 'var(--text-secondary)' }}>Generating your perfect itinerary...</p></>
          ) : (
            <>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', fontSize: 'var(--fs-lg)' }}>
                Ready to create your day-by-day plan?
              </p>
              <Button variant="accent" size="lg" icon={Sparkles} iconPosition="right" onClick={handleGenerate}>
                Generate Itinerary ✨
              </Button>
            </>
          )}
        </div>
      ) : (
        <div className="itinerary-layout">
          <div>
            {/* Controls */}
            <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
              <Button variant={editMode ? 'primary' : 'outline'} icon={Edit3} size="sm" onClick={() => setEditMode(!editMode)}>
                {editMode ? 'Editing' : 'Edit Mode'}
              </Button>
              {editMode && <ItineraryEditor onAdd={handleAddActivity} totalDays={itinerary.length} />}
            </div>

            <TimelineView itinerary={itinerary} editMode={editMode} onRemoveActivity={handleRemoveActivity} />

            {/* Actions */}
            <div className="itinerary-actions">
              <Button variant="primary" icon={Save} onClick={handleSave}>Save Changes</Button>
              <Button variant="outline" icon={Printer} onClick={() => window.print()}>Print Itinerary</Button>
              <Button variant="ghost" icon={CreditCard} onClick={() => navigate('/budget')}>View Budget</Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="itinerary-sidebar">
            <div className="itinerary-sidebar__card">
              <h3 style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--fs-md)' }}>Trip Summary</h3>
              <div style={{ fontSize: 'var(--fs-sm)', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <div>📍 {dest.name}, {dest.state}</div>
                <div>📅 {days} days, {Math.max(days - 1, 0)} nights</div>
                <div>👥 {trip.travelers || 2} travelers</div>
                <div style={{ marginTop: 'var(--space-3)', fontWeight: 'var(--fw-bold)', color: 'var(--primary)', fontSize: 'var(--fs-md)' }}>
                  Total: ₹{totalCost.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  )
}
