import WeatherIcon from './WeatherIcon'
import { getWeatherIcon, mapWeatherCode } from '../../utils/weatherApi'

export default function WeatherCard({ day }) {
  if (!day) return null

  const condition = getWeatherIcon(day.weatherCode || 0)
  const conditionText = mapWeatherCode(day.weatherCode || 0)
  const isHot = day.tempMax > 30
  const isCold = day.tempMax < 15

  const bgGradient = isHot
    ? 'linear-gradient(135deg, rgba(251,191,36,0.1) 0%, rgba(239,68,68,0.05) 100%)'
    : isCold
    ? 'linear-gradient(135deg, rgba(96,165,250,0.1) 0%, rgba(147,197,253,0.05) 100%)'
    : 'transparent'

  const dateStr = new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <div style={{
      minWidth: 150, padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)',
      background: bgGradient, border: '1px solid var(--border-light)',
      textAlign: 'center', flexShrink: 0
    }}>
      <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>{dateStr}</div>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-2)' }}>
        <WeatherIcon condition={condition} size={40} />
      </div>
      <div style={{ fontSize: 'var(--fs-xs)', marginBottom: 'var(--space-2)', fontWeight: 'var(--fw-medium)' }}>{conditionText}</div>
      <div style={{ fontSize: 'var(--fs-lg)', fontWeight: 'var(--fw-bold)', fontFamily: 'var(--font-heading)' }}>
        {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-2)', fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)' }}>
        <span>💧 {day.rainChance || 0}%</span>
        <span>💨 {day.windSpeed || 0} km/h</span>
      </div>
    </div>
  )
}
