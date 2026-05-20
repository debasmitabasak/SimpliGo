import DayPlan from './DayPlan'

export default function TimelineView({ itinerary = [], editMode = false, onRemoveActivity }) {
  if (!itinerary.length) return null

  return (
    <div className="timeline">
      <div className="timeline__line" />
      {itinerary.map((dayPlan, i) => (
        <DayPlan
          key={dayPlan.day}
          dayPlan={dayPlan}
          editMode={editMode}
          onRemoveActivity={(actId) => onRemoveActivity?.(dayPlan.day, actId)}
          defaultExpanded={i === 0}
        />
      ))}
    </div>
  )
}
