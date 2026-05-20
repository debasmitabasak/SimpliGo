import { Lock } from 'lucide-react'

export default function ComingSoon({ icon: Icon, title, description }) {
  return (
    <div style={{
      padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)',
      background: 'var(--bg-card)', border: '1px solid var(--border-light)',
      position: 'relative', overflow: 'hidden', opacity: 0.8
    }}>
      <div style={{
        position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)',
        padding: 'var(--space-1) var(--space-2)', borderRadius: 'var(--radius-pill)',
        background: 'var(--primary-50)', color: 'var(--primary)',
        fontSize: 'var(--fs-xs)', fontWeight: 'var(--fw-semibold)',
        display: 'flex', alignItems: 'center', gap: 4
      }}>
        <Lock size={10} /> Coming Soon
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', filter: 'blur(0.5px)' }}>
        {Icon && <Icon size={24} style={{ color: 'var(--primary)', flexShrink: 0 }} />}
        <div>
          <div style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--space-1)' }}>{title}</div>
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>{description}</div>
        </div>
      </div>
    </div>
  )
}
