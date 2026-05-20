export default function Badge({ variant = 'primary', dot = false, children, className = '' }) {
  return (
    <span className={`badge badge--${variant} ${className}`}>
      {dot && (
        <span style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'currentColor',
          flexShrink: 0
        }} />
      )}
      {children}
    </span>
  )
}
