import { useState, useEffect } from 'react'
import { Users } from 'lucide-react'
import { predictCrowd } from '../../utils/crowdPredictor'

const levelConfig = {
  low: { segments: 1, color: '#10B981', label: 'Low Crowd Expected' },
  moderate: { segments: 2, color: '#F59E0B', label: 'Moderate Crowd' },
  high: { segments: 3, color: '#EF4444', label: 'High Crowd Expected' }
}

export default function CrowdIndicator({ destinationId, date, level: propLevel, score: propScore, compact = false }) {
  const [animated, setAnimated] = useState(0)

  let level = propLevel
  if (!level && destinationId) {
    const prediction = predictCrowd(destinationId, date || new Date().toISOString().split('T')[0])
    level = prediction?.level || 'moderate'
  }

  const config = levelConfig[level] || levelConfig.moderate

  useEffect(() => {
    let t
    for (let i = 1; i <= config.segments; i++) {
      t = setTimeout(() => setAnimated(i), i * 200)
    }
    return () => clearTimeout(t)
  }, [config.segments])

  if (compact) {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--fs-xs)', color: config.color, fontWeight: 'var(--fw-medium)' }}>
        <Users size={12} /> {config.label}
      </span>
    )
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
      <Users size={18} style={{ color: config.color, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', gap: 4, marginBottom: 'var(--space-1)' }}>
          {[1, 2, 3].map(seg => (
            <div key={seg} style={{
              flex: 1, height: 8, borderRadius: 'var(--radius-pill)',
              background: animated >= seg ? config.color : 'var(--bg-tertiary)',
              transition: 'background 0.3s ease'
            }} />
          ))}
        </div>
        <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>{config.label}</div>
      </div>
    </div>
  )
}
