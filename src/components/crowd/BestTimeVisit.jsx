import { crowdData } from '../../data/crowd'

const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const currentMonth = new Date().getMonth() + 1

function getMonthLevel(destId, month) {
  const data = crowdData[destId]
  if (!data) return 'moderate'
  if (data.peakMonths?.includes(month)) return 'high'
  if (data.offPeakMonths?.includes(month)) return 'low'
  return 'moderate'
}

const levelColors = { low: '#10B981', moderate: '#F59E0B', high: '#EF4444' }
const levelBg = { low: 'rgba(16,185,129,0.15)', moderate: 'rgba(245,158,11,0.15)', high: 'rgba(239,68,68,0.15)' }

export default function BestTimeVisit({ destinationId }) {
  const data = crowdData[destinationId]
  if (!data) return null

  return (
    <div>
      {/* Best hours */}
      {data.bestHours && (
        <div style={{ padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', marginBottom: 'var(--space-3)', fontSize: 'var(--fs-sm)' }}>
          🕐 Visit between <strong>{data.bestHours}</strong> for fewer crowds
        </div>
      )}

      {/* Best days */}
      {data.bestDays?.length > 0 && (
        <div style={{ padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', marginBottom: 'var(--space-4)', fontSize: 'var(--fs-sm)' }}>
          📅 Best days: <strong>{data.bestDays.join(', ')}</strong>
        </div>
      )}

      {/* Monthly calendar */}
      <h4 style={{ marginBottom: 'var(--space-3)', fontSize: 'var(--fs-sm)' }}>📊 Monthly Crowd Calendar</h4>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 'var(--space-2)' }}>
        {monthNames.map((name, i) => {
          const month = i + 1
          const level = getMonthLevel(destinationId, month)
          const isCurrent = month === currentMonth
          return (
            <div key={name} title={`${name}: ${level} crowd`} style={{
              padding: 'var(--space-2)', borderRadius: 'var(--radius-sm)', textAlign: 'center',
              background: levelBg[level], color: levelColors[level],
              fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-semibold)',
              border: isCurrent ? `2px solid ${levelColors[level]}` : '1px solid transparent',
              cursor: 'default'
            }}>
              {name}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', marginTop: 'var(--space-3)', fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)' }}>
        <span>🟢 Off-peak</span>
        <span>🟡 Moderate</span>
        <span>🔴 Peak</span>
      </div>

      {/* Festival alerts */}
      {data.festivals?.length > 0 && (
        <div style={{ marginTop: 'var(--space-4)' }}>
          {data.festivals.map((f, i) => (
            <div key={i} style={{ padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)', background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)', fontSize: 'var(--fs-xs)', marginBottom: 'var(--space-2)' }}>
              🎉 {f.name} — {f.note || 'Expect higher crowds'}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
