import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { formatDate } from '../../utils/dateUtils'
import ActivityItem from './ActivityItem'
import DailyExpense from './DailyExpense'

export default function DayPlan({ dayPlan, editMode, onRemoveActivity, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded)

  return (
    <div className="day-plan">
      <div className="day-plan__header" onClick={() => setExpanded(!expanded)}>
        <div>
          <div className="day-plan__title">Day {dayPlan.day} — {dayPlan.title}</div>
          <div className="day-plan__date">{formatDate(dayPlan.date)}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <span className="day-plan__cost">₹{dayPlan.dailyCost.toLocaleString()}</span>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>
      <div className={`day-plan__body ${expanded ? 'day-plan__body--expanded' : 'day-plan__body--collapsed'}`}>
        {dayPlan.activities.map(activity => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            editMode={editMode}
            onRemove={onRemoveActivity}
          />
        ))}
        <DailyExpense dayPlan={dayPlan} />
      </div>
    </div>
  )
}
