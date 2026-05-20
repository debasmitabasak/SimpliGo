import { useWeather } from '../../hooks/useWeather'
import WeatherCard from './WeatherCard'
import Button from '../common/Button'
import { RefreshCw } from 'lucide-react'

export default function WeatherForecast({ lat, lng, startDate, endDate, forecast: extForecast, tips: extTips }) {
  const { forecast: fetched, tips: fetchedTips, loading, error } = useWeather(lat, lng, startDate, endDate, !extForecast)

  const forecast = extForecast || fetched
  const tips = extTips || fetchedTips

  // Find best sightseeing day
  const bestDay = forecast.length > 0
    ? forecast.reduce((best, day) => (day.rainChance || 100) < (best.rainChance || 100) ? day : best, forecast[0])
    : null

  if (loading) {
    return (
      <div>
        <h3 style={{ marginBottom: 'var(--space-4)' }}>🌤️ Weather Forecast</h3>
        <div style={{ display: 'flex', gap: 'var(--space-3)', overflow: 'hidden' }}>
          {[...Array(5)].map((_, i) => <div key={i} className="skeleton" style={{ minWidth: 150, height: 180, borderRadius: 'var(--radius-lg)' }} />)}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', background: 'var(--bg-secondary)', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-3)' }}>Weather data unavailable</p>
        <Button variant="outline" size="sm" icon={RefreshCw} onClick={() => window.location.reload()}>Retry</Button>
      </div>
    )
  }

  if (!forecast.length) return null

  return (
    <div>
      <h3 style={{ marginBottom: 'var(--space-4)' }}>🌤️ Weather Forecast</h3>

      {/* Forecast Strip */}
      <div style={{ display: 'flex', gap: 'var(--space-3)', overflowX: 'auto', paddingBottom: 'var(--space-3)', scrollbarWidth: 'thin' }}>
        {forecast.map((day, i) => <WeatherCard key={i} day={day} />)}
      </div>

      {/* Best day */}
      {bestDay && (
        <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', background: 'var(--primary-50)', display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--fs-sm)' }}>
          🌤️ Best for sightseeing: <strong>{new Date(bestDay.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</strong>
        </div>
      )}

      {/* Tips */}
      {tips.length > 0 && (
        <div style={{ marginTop: 'var(--space-5)' }}>
          <h4 style={{ marginBottom: 'var(--space-3)' }}>💡 Travel Tips</h4>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {tips.map((tip, i) => (
              <div key={i} style={{ padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-pill)', background: 'var(--bg-secondary)', fontSize: 'var(--fs-xs)', border: '1px solid var(--border-light)' }}>
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
