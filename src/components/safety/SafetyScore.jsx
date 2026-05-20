import { useState, useEffect } from 'react'
import { safetyData } from '../../data/safety'

function getColor(score) {
  if (score >= 75) return '#10B981'
  if (score >= 50) return '#F59E0B'
  return '#EF4444'
}

function getLevel(score) {
  if (score >= 75) return 'Safe'
  if (score >= 50) return 'Moderate'
  return 'Caution'
}

export default function SafetyScore({ destinationId }) {
  const safety = safetyData[destinationId]
  const score = safety?.score || 70
  const [animatedOffset, setAnimatedOffset] = useState(null)

  const radius = 60
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color = getColor(score)
  const level = getLevel(score)

  useEffect(() => {
    setAnimatedOffset(circumference)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setAnimatedOffset(offset))
    })
  }, [offset, circumference])

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--bg-tertiary)" strokeWidth="10" />
        <circle
          cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset !== null ? animatedOffset : circumference}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        <text x="70" y="65" textAnchor="middle" dominantBaseline="middle"
          fontSize="28" fontWeight="bold" fill="var(--text-primary)">{score}</text>
        <text x="70" y="90" textAnchor="middle" fontSize="12"
          fill={color} fontWeight="600">{level}</text>
      </svg>
      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-1)' }}>Safety Score</div>
    </div>
  )
}
