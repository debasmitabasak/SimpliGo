import { MapPin, UtensilsCrossed, ShoppingBag, Bed, Coffee, Plane, Train, Compass, X } from 'lucide-react'

const typeIcons = {
  transport: Plane, food: UtensilsCrossed, attraction: MapPin,
  shopping: ShoppingBag, hotel: Bed, rest: Coffee, other: Compass
}

export default function ActivityItem({ activity, editMode, onRemove }) {
  const Icon = typeIcons[activity.type] || Compass

  return (
    <div className={`activity activity--${activity.type}`}>
      <div className="activity__icon"><Icon size={18} /></div>
      <div className="activity__content">
        <div className="activity__time">{activity.time} — {activity.endTime}</div>
        <div className="activity__name">{activity.name}</div>
        {activity.description && <div className="activity__desc">{activity.description}</div>}
      </div>
      <div className="activity__cost">
        {activity.cost > 0 ? `₹${activity.cost.toLocaleString()}` : 'Free'}
      </div>
      {editMode && (
        <button className="activity__remove activity__remove--visible" onClick={() => onRemove?.(activity.id)} title="Remove">
          <X size={12} />
        </button>
      )}
    </div>
  )
}
