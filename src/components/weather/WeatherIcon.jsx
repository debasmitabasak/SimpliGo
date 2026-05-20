import { Sun, CloudSun, Cloud, CloudDrizzle, CloudRain, Snowflake, CloudLightning } from 'lucide-react'

const iconMap = {
  'sun': { Icon: Sun, className: 'weather-icon--sun' },
  'cloud-sun': { Icon: CloudSun, className: 'weather-icon--cloud-sun' },
  'cloud': { Icon: Cloud, className: 'weather-icon--cloud' },
  'cloud-drizzle': { Icon: CloudDrizzle, className: 'weather-icon--rain' },
  'cloud-rain': { Icon: CloudRain, className: 'weather-icon--rain' },
  'snowflake': { Icon: Snowflake, className: 'weather-icon--snow' },
  'cloud-lightning': { Icon: CloudLightning, className: 'weather-icon--lightning' }
}

export default function WeatherIcon({ condition = 'sun', size = 48, animated = true }) {
  const { Icon, className } = iconMap[condition] || iconMap['sun']

  return (
    <Icon
      size={size}
      className={animated ? className : ''}
      style={{ flexShrink: 0 }}
    />
  )
}
