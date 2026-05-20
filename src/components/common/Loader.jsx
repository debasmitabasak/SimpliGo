export default function Loader({ variant = 'inline', text = 'Loading...', className = '', children }) {
  if (variant === 'skeleton') {
    return <div className={`skeleton ${className}`}>{children}</div>
  }

  if (variant === 'fullPage') {
    return (
      <div
        className={className}
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-overlay)',
          zIndex: 'var(--z-modal)',
          gap: 'var(--space-4)'
        }}
      >
        <div style={{
          width: 40,
          height: 40,
          border: '3px solid var(--border-light)',
          borderTopColor: 'var(--primary)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
        {text && (
          <p style={{
            color: 'var(--text-inverse)',
            fontSize: 'var(--fs-sm)',
            fontWeight: 'var(--fw-medium)'
          }}>
            {text}
          </p>
        )}
      </div>
    )
  }

  // inline variant
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-2)'
      }}
    >
      <div style={{
        width: 16,
        height: 16,
        border: '2px solid var(--border-light)',
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      {text && (
        <span style={{
          fontSize: 'var(--fs-sm)',
          color: 'var(--text-secondary)'
        }}>
          {text}
        </span>
      )}
    </div>
  )
}
