import { safetyData } from '../../data/safety'
import Badge from '../common/Badge'

export default function SafetyBadge({ destinationId, compact = false }) {
  const safety = safetyData[destinationId]
  const score = safety?.score || 70

  if (score >= 75) {
    return <Badge variant="success">{compact ? '✅ Safe' : `✅ Safe (${score})`}</Badge>
  }
  if (score >= 50) {
    return <Badge variant="warning">{compact ? '⚠️ Moderate' : `⚠️ Moderate (${score})`}</Badge>
  }
  return <Badge variant="danger">{compact ? '🚨 Caution' : `🚨 Caution (${score})`}</Badge>
}
