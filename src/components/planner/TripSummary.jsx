import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useTrip } from '../../context/TripContext'
import { Calendar, Users, MapPin, Route, Shield, BarChart3, Bookmark } from 'lucide-react'
import { getWikiSummary } from '../../utils/wikiApi'
import { predictCrowd } from '../../utils/crowdPredictor'
import { safetyData } from '../../data/safety'
import { formatDate, getDaysBetween } from '../../utils/dateUtils'
import Badge from '../common/Badge'
import Button from '../common/Button'

export default function TripSummary({ trip, directions, onSave }) {
  const { user } = useAuth()
  const { saveTrip, deleteTrip } = useTrip()
  const [wikiDesc, setWikiDesc] = useState('')
  const [saved, setSaved] = useState(trip.is_saved || false)
  const [saving, setSaving] = useState(false)

  const dest = trip.destinationData
  const safety = safetyData[trip.destination]
  const crowd = predictCrowd(trip.destination, trip.startDate)
  const days = getDaysBetween(trip.startDate, trip.endDate)
  const nights = Math.max(days - 1, 0)

  useEffect(() => {
    if (dest?.name) {
      getWikiSummary(dest.name).then(data => setWikiDesc(data.extract))
    }
  }, [dest?.name])

  const handleSave = async () => {
    if (!user?.id || saving) return
    setSaving(true)
    try {
      if (saved) {
        if (trip.id && !String(trip.id).startsWith('local-')) {
          await deleteTrip(trip.id)
        }
        setSaved(false)
        onSave?.(null)
      } else {
        const result = await saveTrip({
          ...trip,
          user_id: user.id
        })
        if (result) {
          setSaved(true)
          onSave?.(result)
        }
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="trip-summary">
      <div className="trip-summary__hero">
        <img src={dest?.image || '/images/hero.jpg'} alt={dest?.name} />
        <div className="trip-summary__hero-overlay" />
        <div className="trip-summary__hero-text">
          <h2>{dest?.name || 'Destination'}</h2>
          <p>{dest?.state}</p>
        </div>
      </div>

      <div className="trip-summary__body">
        <div className="trip-summary__meta">
          <div className="trip-summary__meta-item">
            <Calendar size={18} />
            <span>{formatDate(trip.startDate)} — {formatDate(trip.endDate)} ({days} days, {nights} nights)</span>
          </div>
          <div className="trip-summary__meta-item">
            <Users size={18} />
            <span>{trip.travelers} traveler{trip.travelers > 1 ? 's' : ''} · {trip.travelType} trip</span>
          </div>
          {directions && (
            <>
              <div className="trip-summary__meta-item">
                <Route size={18} />
                <span>{directions.distance} by road</span>
              </div>
              <div className="trip-summary__meta-item">
                <MapPin size={18} />
                <span>{directions.duration} drive</span>
              </div>
            </>
          )}
        </div>

        <div className="trip-summary__badges">
          {safety && (
            <Badge variant={safety.score >= 80 ? 'success' : safety.score >= 65 ? 'warning' : 'danger'}>
              <Shield size={12} /> {safety.level} (Score: {safety.score})
            </Badge>
          )}
          <Badge variant={crowd.level === 'Low' ? 'success' : crowd.level === 'Moderate' ? 'warning' : 'danger'}>
            <BarChart3 size={12} /> {crowd.level} Crowd
          </Badge>
          {crowd.festival && <Badge variant="info">🎉 {crowd.festival}</Badge>}
        </div>

        {wikiDesc && (
          <p className="trip-summary__description">{wikiDesc}</p>
        )}

        <div style={{ marginTop: 'var(--space-5)' }}>
          <Button
            variant={saved ? 'success' : 'outline'}
            icon={Bookmark}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving...' : saved ? 'Saved ✓ (Click to Unsave)' : 'Save Trip'}
          </Button>
        </div>
      </div>
    </div>
  )
}
