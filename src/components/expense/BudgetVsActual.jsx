import { useMemo } from 'react'

const catColors = { food: '#F59E0B', transport: '#3B82F6', hotel: '#8B5CF6', shopping: '#EC4899', misc: '#6B7280' }
const catLabels = { food: '🍽️ Food', transport: '🚗 Transport', hotel: '🏨 Hotel', shopping: '🛍️ Shopping', misc: '📋 Misc' }

export default function BudgetVsActual({ plannedBudget = 0, expenses = [], daysRemaining = 0 }) {
  const totalSpent = useMemo(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses])
  const remaining = plannedBudget - totalSpent
  const percentage = plannedBudget > 0 ? Math.round((totalSpent / plannedBudget) * 100) : 0
  const barColor = percentage > 85 ? '#EF4444' : percentage > 60 ? '#F59E0B' : '#10B981'

  const byCategory = useMemo(() => {
    const map = {}
    expenses.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount })
    return map
  }, [expenses])

  // Rough planned per category (proportional estimate)
  const plannedPerCat = { food: 0.25, transport: 0.2, hotel: 0.3, shopping: 0.1, misc: 0.15 }

  return (
    <div>
      {/* Overall Progress */}
      <div className="bva-progress">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--fs-sm)' }}>
          <span>₹{totalSpent.toLocaleString()} of ₹{plannedBudget.toLocaleString()} spent</span>
          <span style={{ fontWeight: 'var(--fw-semibold)', color: barColor }}>{percentage}%</span>
        </div>
        <div className="bva-bar">
          <div className="bva-bar__fill" style={{ width: `${Math.min(percentage, 100)}%`, background: barColor }} />
        </div>

        {/* Per-category comparison */}
        {Object.entries(catLabels).map(([cat, label]) => {
          const actual = byCategory[cat] || 0
          const planned = Math.round(plannedBudget * (plannedPerCat[cat] || 0.1))
          const diff = planned - actual
          const maxVal = Math.max(actual, planned, 1)

          return (
            <div key={cat} className="bva-row">
              <span style={{ fontSize: 'var(--fs-sm)', minWidth: 120 }}>{label}</span>
              <div className="bva-row__bars" style={{ flex: 1 }}>
                <div className="bva-row__bar" style={{ width: `${(planned / maxVal) * 100}%`, background: 'var(--bg-tertiary)', maxWidth: '100%' }} />
                <div className="bva-row__bar" style={{ width: `${(actual / maxVal) * 100}%`, background: catColors[cat], maxWidth: '100%' }} />
              </div>
              <span className="bva-row__diff" style={{ color: diff >= 0 ? '#10B981' : '#EF4444' }}>
                {diff >= 0 ? `₹${diff.toLocaleString()} under` : `₹${Math.abs(diff).toLocaleString()} over`}
              </span>
            </div>
          )
        })}
      </div>

      {/* Remaining */}
      <div className="bva-remaining">
        <div className="bva-remaining__value">₹{Math.max(remaining, 0).toLocaleString()}</div>
        <div className="bva-remaining__label">remaining budget</div>
        {daysRemaining > 0 && (
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', marginTop: 'var(--space-2)' }}>
            ₹{Math.round(Math.max(remaining, 0) / daysRemaining).toLocaleString()}/day remaining
          </div>
        )}
      </div>
    </div>
  )
}
