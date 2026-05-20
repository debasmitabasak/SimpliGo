import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { destinations } from '../../data/destinations'

function getDaysUntil(dateStr) {
  return Math.ceil((new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24))
}

export default function TravelReminders({ trips = [] }) {
  const [dismissed, setDismissed] = useState(new Set())

  const reminders = []
  trips.filter(t => t.status === 'upcoming' || t.status === 'planned').forEach(trip => {
    const daysUntil = getDaysUntil(trip.start_date)
    const dest = destinations.find(d => d.id === trip.destination)
    const name = dest?.name || trip.destination

    if (daysUntil <= 1 && daysUntil >= 0) reminders.push({ id: `${trip.id}-go`, icon: '🎒', text: 'Time to go! Your trip starts today/tomorrow', trip })
    else if (daysUntil <= 3) reminders.push({ id: `${trip.id}-pack`, icon: '🧳', text: `Pack your bags! ${name} trip in ${daysUntil} days`, trip })
    else if (daysUntil <= 7) reminders.push({ id: `${trip.id}-weather`, icon: '🌤️', text: `Check weather forecast for ${name}`, trip })
    else if (daysUntil <= 14) reminders.push({ id: `${trip.id}-itinerary`, icon: '📋', text: `Review your ${name} itinerary`, trip })
  })

  const visible = reminders.filter(r => !dismissed.has(r.id))

  if (!visible.length) return null

  return (
    <div className="dash-section">
      <h2 className="dash-section__header">🔔 Travel Reminders</h2>
      {visible.map(r => (
        <div key={r.id} className="reminder-card">
          <span className="reminder-card__icon">{r.icon}</span>
          <span className="reminder-card__text">
            {r.text} — <Link to={`/trip/${r.trip.id}`} style={{ color: 'var(--primary)' }}>View Trip</Link>
          </span>
          <button className="reminder-card__dismiss" onClick={() => setDismissed(prev => new Set([...prev, r.id]))}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  )
}
