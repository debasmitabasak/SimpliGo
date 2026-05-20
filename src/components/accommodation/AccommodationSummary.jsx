export default function AccommodationSummary({ pricePerNight = 2500, nights = 3, rooms = 1, travelers = 2 }) {
  const total = pricePerNight * nights * rooms

  return (
    <div className="accom-summary">
      <h3>💰 Estimated Accommodation Cost</h3>
      <div className="accom-summary__row">
        <span>Price per night</span>
        <span>₹{pricePerNight.toLocaleString()}</span>
      </div>
      <div className="accom-summary__row">
        <span>Nights</span>
        <span>{nights}</span>
      </div>
      <div className="accom-summary__row">
        <span>Rooms</span>
        <span>{rooms}</span>
      </div>
      <div className="accom-summary__row">
        <span>Travelers</span>
        <span>{travelers}</span>
      </div>
      <div className="accom-summary__row accom-summary__total">
        <span>Total</span>
        <span>₹{total.toLocaleString()}</span>
      </div>
      <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-3)' }}>
        Prices are estimated based on Google data
      </p>
    </div>
  )
}
