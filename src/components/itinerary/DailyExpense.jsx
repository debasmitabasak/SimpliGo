export default function DailyExpense({ dayPlan }) {
  const cats = {}
  dayPlan.activities.forEach(a => {
    const cat = a.type === 'rest' ? 'other' : a.type
    cats[cat] = (cats[cat] || 0) + (a.cost || 0)
  })
  const total = Object.values(cats).reduce((s, v) => s + v, 0)
  const colors = { food: '#F59E0B', attraction: '#10B981', transport: '#3B82F6', shopping: '#EC4899', hotel: '#8B5CF6', other: '#6B7280' }
  const labels = { food: '🍽️ Food', attraction: '🎫 Attractions', transport: '✈️ Transport', shopping: '🛍️ Shopping', hotel: '🏨 Hotel', other: '📋 Other' }

  return (
    <div className="daily-expense">
      {Object.entries(cats).filter(([,v]) => v > 0).map(([cat, amount]) => (
        <div key={cat} className="daily-expense__row">
          <span>{labels[cat] || cat}</span>
          <span>₹{amount.toLocaleString()}</span>
        </div>
      ))}
      <div className="daily-expense__row daily-expense__total">
        <span>Total</span>
        <span>₹{total.toLocaleString()}</span>
      </div>
      {total > 0 && (
        <div className="daily-expense__bar">
          {Object.entries(cats).filter(([,v]) => v > 0).map(([cat, amount]) => (
            <div key={cat} className="daily-expense__bar-seg" style={{ width: `${(amount / total) * 100}%`, background: colors[cat] || '#6B7280' }} />
          ))}
        </div>
      )}
    </div>
  )
}
