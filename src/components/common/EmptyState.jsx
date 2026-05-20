import { useNavigate } from 'react-router-dom'
import Button from './Button'

export default function EmptyState({ icon: Icon, title, description, actionLabel, actionLink, onAction }) {
  const navigate = useNavigate()

  const handleAction = () => {
    if (onAction) onAction()
    else if (actionLink) navigate(actionLink)
  }

  return (
    <div style={{ textAlign: 'center', padding: 'var(--space-10) var(--space-4)' }}>
      {Icon && (
        <div style={{ marginBottom: 'var(--space-4)', color: 'var(--text-tertiary)' }}>
          <Icon size={56} strokeWidth={1.2} />
        </div>
      )}
      {title && <h3 style={{ marginBottom: 'var(--space-2)', fontFamily: 'var(--font-heading)' }}>{title}</h3>}
      {description && <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--space-5)', maxWidth: 400, margin: '0 auto var(--space-5)' }}>{description}</p>}
      {actionLabel && <Button variant="accent" onClick={handleAction}>{actionLabel}</Button>}
    </div>
  )
}
