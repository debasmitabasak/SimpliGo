import { useState, useEffect } from 'react'

export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  color,
  showPercent = true,
  animated = true,
  className = ''
}) {
  const percent = Math.min(Math.round((value / max) * 100), 100)
  const [width, setWidth] = useState(animated ? 0 : percent)

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setWidth(percent), 50)
      return () => clearTimeout(timer)
    } else {
      setWidth(percent)
    }
  }, [percent, animated])

  const getColor = () => {
    if (color) return color
    if (percent <= 60) return 'var(--success)'
    if (percent <= 85) return 'var(--warning)'
    return 'var(--danger)'
  }

  return (
    <div className={className}>
      {label && (
        <div style={{
          fontSize: 'var(--fs-sm)',
          color: 'var(--text-secondary)',
          marginBottom: 'var(--space-2)',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <span>{label}</span>
          {showPercent && (
            <span style={{ fontWeight: 'var(--fw-semibold)' }}>{percent}%</span>
          )}
        </div>
      )}
      <div style={{
        width: '100%',
        height: '8px',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-pill)',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${width}%`,
          height: '100%',
          background: getColor(),
          borderRadius: 'var(--radius-pill)',
          transition: animated ? 'width 0.8s ease' : 'none'
        }} />
      </div>
      {!label && showPercent && (
        <div style={{
          fontSize: 'var(--fs-xs)',
          color: 'var(--text-tertiary)',
          marginTop: 'var(--space-1)',
          textAlign: 'right'
        }}>
          {percent}%
        </div>
      )}
    </div>
  )
}
