import { useState, useEffect, useRef } from 'react'
import { searchNearbyPlaces } from '../utils/placesApi'

/**
 * Hook to fetch and cache nearby places
 * @param {number} lat
 * @param {number} lng
 * @param {string} type - 'tourist_attraction', 'restaurant', 'lodging', 'shopping_mall'
 * @param {boolean} enabled - whether to fetch (default true)
 */
export function usePlaces(lat, lng, type, enabled = true) {
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const cache = useRef({})

  useEffect(() => {
    if (!enabled || !lat || !lng || !type) return

    const cacheKey = `${lat},${lng}-${type}`
    if (cache.current[cacheKey]) {
      setPlaces(cache.current[cacheKey])
      return
    }

    setLoading(true)
    setError(null)

    searchNearbyPlaces(lat, lng, type)
      .then(results => {
        cache.current[cacheKey] = results
        setPlaces(results)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [lat, lng, type, enabled])

  return { places, loading, error }
}
