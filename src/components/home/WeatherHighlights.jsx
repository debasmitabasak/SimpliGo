const weatherData = [
  { city: 'Goa', icon: '☀️', temp: '32°C', condition: 'Sunny & Humid', best: 'Nov – Feb' },
  { city: 'Jaipur', icon: '🌤️', temp: '35°C', condition: 'Hot & Clear', best: 'Oct – Mar' },
  { city: 'Manali', icon: '⛅', temp: '18°C', condition: 'Pleasant & Cool', best: 'Mar – Jun' },
  { city: 'Kerala', icon: '🌧️', temp: '28°C', condition: 'Warm & Rainy', best: 'Sep – Feb' },
]

export default function WeatherHighlights() {
  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Weather Right Now</h2>
        <p className="section-subtitle">Check conditions at popular destinations</p>

        <div className="weather__grid">
          {weatherData.map(w => (
            <div key={w.city} className="weather-card">
              <div className="weather-card__icon">{w.icon}</div>
              <h3 className="weather-card__city">{w.city}</h3>
              <div className="weather-card__temp">{w.temp}</div>
              <p className="weather-card__condition">{w.condition}</p>
              <span className="weather-card__best">Best: {w.best}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
