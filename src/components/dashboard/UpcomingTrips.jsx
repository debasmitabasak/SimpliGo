import { useNavigate } from 'react-router-dom'
import { CalendarDays, Eye, ListTodo, Trash2 } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { formatDate } from '../../utils/dateUtils'
import Badge from '../common/Badge'
import Button from '../common/Button'

export default function UpcomingTrips({ trips = [], onDelete }) {
  const navigate = useNavigate()

  const getCountdown = (startDate) => {
    const days = Math.ceil((new Date(startDate) - new Date()) / (1000 * 60 * 60 * 24))
    if (days <= 0) return 'Ongoing'
    if (days === 1) return 'Tomorrow!'
    return `in ${days} days!`
  }

  if (!trips.length) {
    return (
      <div className="dash-section">
        <h2 className="dash-section__header"><CalendarDays size={20} /> Upcoming Trips</h2>
        <div className="dash-empty">
          <div className="dash-empty__icon">✈️</div>
          <p>No upcoming trips planned</p>
          <Button variant="accent" onClick={() => navigate('/plan')}>Plan Your First Trip</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="dash-section">
      <h2 className="dash-section__header"><CalendarDays size={20} /> Upcoming Trips</h2>
      {trips.map(trip => {
        const dest = destinations.find(d => d.id === trip.destination)
        return (
          <div key={trip.id} className="upcoming-card" onClick={() => navigate(`/trip/${trip.id}`)}>
            <img className="upcoming-card__bg" src={dest?.image || ''} alt={dest?.name || 'Trip'} />
            <div className="upcoming-card__overlay" />
            <div className="upcoming-card__countdown">{getCountdown(trip.start_date)}</div>
            <div className="upcoming-card__content">
              <div className="upcoming-card__name">{dest?.name || trip.destination}</div>
              <div className="upcoming-card__meta">
                <span>📅 {formatDate(trip.start_date)} — {formatDate(trip.end_date)}</span>
                <span>👥 {trip.travelers} travelers</span>
                <span>💰 ₹{(trip.estimated_budget || 0).toLocaleString()}</span>
              </div>
              <div className="upcoming-card__actions" onClick={e => e.stopPropagation()}>
                <Button variant="ghost" size="sm" icon={Eye} onClick={() => navigate(`/trip/${trip.id}`)}>View</Button>
                <Button variant="ghost" size="sm" icon={ListTodo} onClick={() => navigate(`/trip/${trip.id}/itinerary`)}>Itinerary</Button>
                <Button variant="ghost" size="sm" icon={Trash2} onClick={() => onDelete?.(trip.id)} style={{ color: 'var(--danger)' }}>Delete</Button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
