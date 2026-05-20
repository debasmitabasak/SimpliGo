import { crowdData } from '../data/crowd'

/**
 * Predict crowd level for a destination on a given date
 * @param {string} destinationId
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {Object} { level, color, suggestion }
 */
export function predictCrowd(destinationId, dateStr) {
  const data = crowdData[destinationId]
  if (!data) return { level: 'Unknown', color: 'gray', suggestion: '' }

  const date = new Date(dateStr)
  const month = date.getMonth() + 1
  const dayOfWeek = date.getDay()
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

  let level = 'Low'
  let score = 1

  // Month-based
  if (data.peakMonths.includes(month)) { level = 'High'; score = 3 }
  else if (data.moderateMonths.includes(month)) { level = 'Moderate'; score = 2 }

  // Weekend boost
  if (isWeekend && score < 3) { score = Math.min(score + 1, 3) }

  // Festival check
  const festival = data.festivals.find(f => f.month === month)
  if (festival && festival.crowdLevel === 'extreme') { score = 3; level = 'Very High' }
  else if (festival && festival.crowdLevel === 'high') { score = 3; level = 'High' }

  // Final level
  if (score === 1) level = 'Low'
  else if (score === 2) level = 'Moderate'
  else if (level !== 'Very High') level = 'High'

  const colors = {
    Low: 'var(--success)',
    Moderate: 'var(--warning)',
    High: 'var(--danger)',
    'Very High': 'var(--danger)'
  }

  return {
    level,
    score,
    color: colors[level],
    isWeekend,
    festival: festival?.name || null,
    bestHours: data.bestHours,
    bestDays: data.bestDays,
    suggestion: level === 'High' || level === 'Very High'
      ? `Visit early morning (${data.bestHours}) to avoid crowds`
      : level === 'Moderate'
      ? `Consider visiting on ${data.bestDays.join(' or ')} for fewer crowds`
      : 'Great time to visit! Low crowds expected.'
  }
}
