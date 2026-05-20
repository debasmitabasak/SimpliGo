import { useState, useEffect, useRef } from 'react'
import { getWeatherForecast, generateWeatherTips } from '../utils/weatherApi'

/**
 * Hook to fetch weather forecast with caching
 */
export function useWeather(lat, lng, startDate, endDate, enabled = true) {
  const [forecast, setForecast] = useState([])
  const [tips, setTips] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const cache = useRef({})

  useEffect(() => {
    if (!enabled || !lat || !lng || !startDate || !endDate) return

    const cacheKey = `${lat},${lng}-${startDate}-${endDate}`
    if (cache.current[cacheKey]) {
      setForecast(cache.current[cacheKey].forecast)
      setTips(cache.current[cacheKey].tips)
      return
    }

    setLoading(true)
    setError(null)

    getWeatherForecast(lat, lng, startDate, endDate)
      .then(data => {
        const weatherTips = generateWeatherTips(data)
        cache.current[cacheKey] = { forecast: data, tips: weatherTips }
        setForecast(data)
        setTips(weatherTips)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [lat, lng, startDate, endDate, enabled])

  return { forecast, tips, loading, error }
}
