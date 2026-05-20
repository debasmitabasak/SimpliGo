const METEO_API = 'https://api.open-meteo.com/v1/forecast'

/**
 * Get weather forecast for coordinates and date range
 * @param {number} lat
 * @param {number} lng
 * @param {string} startDate - YYYY-MM-DD
 * @param {string} endDate - YYYY-MM-DD
 * @returns {Promise<Array>} Daily forecast objects
 */
export async function getWeatherForecast(lat, lng, startDate, endDate) {
  try {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lng,
      start_date: startDate,
      end_date: endDate,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,windspeed_10m_max,relative_humidity_2m_max',
      timezone: 'Asia/Kolkata'
    })

    const response = await fetch(`${METEO_API}?${params}`)
    if (!response.ok) throw new Error('Weather API error')

    const data = await response.json()
    const { daily } = data

    return daily.time.map((date, i) => ({
      date,
      tempMax: Math.round(daily.temperature_2m_max[i]),
      tempMin: Math.round(daily.temperature_2m_min[i]),
      rainChance: daily.precipitation_probability_max[i],
      humidity: daily.relative_humidity_2m_max[i],
      windSpeed: Math.round(daily.windspeed_10m_max[i]),
      weatherCode: daily.weathercode[i],
      condition: mapWeatherCode(daily.weathercode[i]),
      icon: getWeatherIcon(daily.weathercode[i])
    }))
  } catch (error) {
    console.error('Weather fetch failed:', error)
    return []
  }
}

/** Map WMO weather codes to human-readable conditions */
export function mapWeatherCode(code) {
  const codes = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Icy fog',
    51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
    61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
    71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
    80: 'Slight showers', 81: 'Moderate showers', 82: 'Heavy showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Severe thunderstorm'
  }
  return codes[code] || 'Unknown'
}

/** Map weather codes to icon names */
export function getWeatherIcon(code) {
  if (code <= 1) return 'sun'
  if (code <= 3) return 'cloud-sun'
  if (code <= 48) return 'cloud'
  if (code <= 55) return 'cloud-drizzle'
  if (code <= 65) return 'cloud-rain'
  if (code <= 75) return 'snowflake'
  if (code <= 82) return 'cloud-rain'
  return 'cloud-lightning'
}

/** Generate travel tips based on weather forecast */
export function generateWeatherTips(forecast) {
  const tips = []

  const hasRain = forecast.some(d => d.rainChance > 50)
  const hasHeat = forecast.some(d => d.tempMax > 35)
  const hasCold = forecast.some(d => d.tempMin < 10)
  const hasStorm = forecast.some(d => d.weatherCode >= 95)
  const hasSnow = forecast.some(d => d.weatherCode >= 71 && d.weatherCode <= 75)

  if (hasRain) tips.push('🌧️ Rain expected — carry an umbrella and waterproof bag')
  if (hasHeat) tips.push('☀️ High temperatures — pack sunscreen, hat, and stay hydrated')
  if (hasCold) tips.push('🧥 Cold weather — pack warm layers and jackets')
  if (hasStorm) tips.push('⛈️ Thunderstorms possible — plan indoor activities as backup')
  if (hasSnow) tips.push('❄️ Snow expected — bring warm boots and thermal wear')
  if (!hasRain && !hasCold) tips.push('✅ Great weather for outdoor sightseeing!')

  const bestDay = forecast.reduce((best, day) =>
    (day.rainChance < best.rainChance) ? day : best
  , forecast[0])
  if (bestDay) tips.push(`🌤️ Best day for sightseeing: ${bestDay.date} (${bestDay.rainChance}% rain chance)`)

  return tips
}
