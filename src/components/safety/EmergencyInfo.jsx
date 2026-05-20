import { useState } from 'react'
import { Phone, ChevronDown, ChevronUp, AlertTriangle, ShieldOff } from 'lucide-react'
import { safetyData } from '../../data/safety'

const emergencyContacts = [
  { label: 'Police', number: '100' },
  { label: 'Ambulance', number: '102' },
  { label: 'Fire', number: '101' },
  { label: 'Tourist Helpline', number: '1800-111-363' },
  { label: 'Women Helpline', number: '1091' }
]

export default function EmergencyInfo({ destinationId }) {
  const safety = safetyData[destinationId]
  const [precautionsOpen, setPrecautionsOpen] = useState(false)

  return (
    <div>
      {/* Emergency Contacts */}
      <div style={{ padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-4)' }}>
        <h4 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
          <Phone size={16} /> Emergency Contacts
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>
          {emergencyContacts.map(c => (
            <a key={c.number} href={`tel:${c.number}`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--fs-sm)', color: 'var(--text-primary)', textDecoration: 'none', background: 'var(--bg-secondary)' }}>
              📞 <span>{c.label}: <strong>{c.number}</strong></span>
            </a>
          ))}
        </div>
      </div>

      {/* Precautions */}
      {safety?.precautions?.length > 0 && (
        <div style={{ padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-4)' }}>
          <button onClick={() => setPrecautionsOpen(!precautionsOpen)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-sm)', fontFamily: 'var(--font-body)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <AlertTriangle size={16} /> Precautions ({safety.precautions.length})
            </span>
            {precautionsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          {precautionsOpen && (
            <ul style={{ marginTop: 'var(--space-3)', paddingLeft: 'var(--space-4)', fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-relaxed)' }}>
              {safety.precautions.map((p, i) => <li key={i} style={{ marginBottom: 'var(--space-2)' }}>⚠️ {p}</li>)}
            </ul>
          )}
        </div>
      )}

      {/* Scam Awareness */}
      {safety?.scamTips?.length > 0 && (
        <div>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
            <ShieldOff size={16} /> Scam Awareness
          </h4>
          {safety.scamTips.map((tip, i) => (
            <div key={i} style={{ padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)', border: '1px solid var(--border-light)', borderLeft: '3px solid var(--warning)', marginBottom: 'var(--space-2)', fontSize: 'var(--fs-sm)' }}>
              🚫 {tip}
            </div>
          ))}
        </div>
      )}

      {/* Night Safety */}
      {safety?.nightSafety && (
        <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', fontSize: 'var(--fs-sm)' }}>
          🌙 Night Safety: <strong>{safety.nightSafety}</strong>
        </div>
      )}
    </div>
  )
}
