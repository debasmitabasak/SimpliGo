export default function Card({
  image,
  imageAlt = '',
  imageHeight,
  badge,
  hover = true,
  glass = false,
  className = '',
  onClick,
  children
}) {
  const classes = [
    'card',
    hover ? 'card--hover' : '',
    glass ? 'card--glass' : '',
    className
  ].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      onClick={onClick}
      style={{ position: 'relative', ...(onClick ? { cursor: 'pointer' } : {}) }}
    >
      {badge && <div className="card__badge">{badge}</div>}
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="card__image"
          style={imageHeight ? { height: imageHeight } : undefined}
        />
      )}
      {children}
    </div>
  )
}
