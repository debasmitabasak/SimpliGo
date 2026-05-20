import { Star } from 'lucide-react'

export default function Rating({ value = 0, max = 5, count, size = 'sm', className = '' }) {
  const iconSize = size === 'sm' ? 14 : size === 'md' ? 18 : 24
  const stars = []

  for (let i = 1; i <= max; i++) {
    if (i <= Math.floor(value)) {
      // Full star
      stars.push(<Star key={i} size={iconSize} fill="#e8930c" color="#e8930c" />)
    } else if (i === Math.ceil(value) && value % 1 !== 0) {
      // Half star (partial fill)
      stars.push(
        <span key={i} style={{ position: 'relative', display: 'inline-flex' }}>
          <Star size={iconSize} color="#d1d5db" />
          <span style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${(value % 1) * 100}%`,
            overflow: 'hidden'
          }}>
            <Star size={iconSize} fill="#e8930c" color="#e8930c" />
          </span>
        </span>
      )
    } else {
      // Empty star
      stars.push(<Star key={i} size={iconSize} color="#d1d5db" />)
    }
  }

  return (
    <div
      className={`rating ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}
    >
      {stars}
      {count !== undefined && (
        <span style={{
          marginLeft: '6px',
          fontSize: size === 'sm' ? '12px' : '14px',
          color: 'var(--text-tertiary)'
        }}>
          ({count})
        </span>
      )}
    </div>
  )
}
