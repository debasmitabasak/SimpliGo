# Phase 6: API Integration Layer

## Project Context

**Project Name**: SimpliGo — Smart AI Travel Planner Website
**Tech Stack**: Vite + React 18, Supabase, Google Maps/Places/Directions API, Open-Meteo API, Wikipedia API

### Current Project State (After Phase 5)
- Complete home page (7 sections)
- Supabase auth working: register, login, logout, password reset
- AuthContext, ProtectedRoute, profile page
- Navbar shows user avatar dropdown (logged in) or login/register buttons
- All common UI components built (Button, Card, Modal, SearchBar, etc.)
- Data files: `destinations.js` (15 cities), `testimonials.js`, `categories.js`
- Environment variables set: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_GOOGLE_MAPS_API_KEY`

### APIs to Integrate in This Phase
1. **Google Places API** — search nearby attractions, restaurants, hotels, shopping; get place details and photos
2. **Google Directions API** — get route, distance, duration between source and destination
3. **Wikipedia API** — get destination/landmark descriptions
4. **Open-Meteo API** — get weather forecast for coordinates and date range

### Hybrid Data Architecture
- **80% from APIs**: Attractions, restaurants, hotels, shopping (Google Places), routes (Directions), descriptions (Wikipedia), weather (Open-Meteo)
- **20% local curated data**: Entry fees, must-try foods, souvenirs, safety scores, transport costs, crowd patterns (India-specific, not available in any API)

---

## What This Phase Builds

All API wrapper utilities and curated local data files. This is the data foundation for Phases 7-11. No UI components are built here — only data-fetching functions and static data files.

---

## Tasks

### 6.1 — Google Places API Wrapper (`src/utils/placesApi.js`)

Uses the `@react-google-maps/api` library's `PlacesService` or direct fetch calls.

**Important**: Google Places API requires the Google Maps JavaScript API to be loaded. The `@react-google-maps/api` library provides a `useJsApiLoader` hook. For utility functions, we'll use the `google.maps.places.PlacesService` directly.

**Alternative approach**: Since Places API calls need the Maps JS SDK loaded, create a module that accepts the `google.maps` object and returns functions:

```javascript
// src/utils/placesApi.js

// Helper to get PlacesService (needs a map or div element)
let placesService = null

export function initPlacesService() {
  if (!placesService && window.google) {
    const div = document.createElement('div')
    placesService = new window.google.maps.places.PlacesService(div)
  }
  return placesService
}

/**
 * Search nearby places by type
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @param {string} type - Place type: 'tourist_attraction', 'restaurant', 'lodging', 'shopping_mall'
 * @param {number} radius - Search radius in meters (default 10000 = 10km)
 * @returns {Promise<Array>} Array of place objects
 */
export function searchNearbyPlaces(lat, lng, type, radius = 10000) {
  return new Promise((resolve, reject) => {
    const service = initPlacesService()
    if (!service) { reject(new Error('Places service not initialized')); return }
    
    service.nearbySearch({
      location: { lat, lng },
      radius,
      type
    }, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        resolve(results.map(place => ({
          placeId: place.place_id,
          name: place.name,
          rating: place.rating || 0,
          userRatingsTotal: place.user_ratings_total || 0,
          priceLevel: place.price_level,
          vicinity: place.vicinity,
          types: place.types,
          location: {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          },
          photos: place.photos?.map(p => p.getUrl({ maxWidth: 400 })) || [],
          openNow: place.opening_hours?.isOpen?.() ?? null
        })))
      } else {
        resolve([]) // Return empty array on no results
      }
    })
  })
}

/**
 * Get detailed info about a specific place
 * @param {string} placeId - Google Place ID
 * @returns {Promise<Object>} Place details
 */
export function getPlaceDetails(placeId) {
  return new Promise((resolve, reject) => {
    const service = initPlacesService()
    if (!service) { reject(new Error('Places service not initialized')); return }
    
    service.getDetails({
      placeId,
      fields: ['name', 'formatted_address', 'rating', 'reviews', 'opening_hours',
               'photos', 'website', 'formatted_phone_number', 'price_level',
               'types', 'geometry', 'url', 'user_ratings_total']
    }, (place, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        resolve({
          placeId: place.place_id,
          name: place.name,
          address: place.formatted_address,
          rating: place.rating || 0,
          userRatingsTotal: place.user_ratings_total || 0,
          priceLevel: place.price_level,
          phone: place.formatted_phone_number,
          website: place.website,
          googleMapsUrl: place.url,
          types: place.types,
          location: {
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng()
          },
          photos: place.photos?.map(p => p.getUrl({ maxWidth: 800 })) || [],
          openingHours: place.opening_hours?.weekday_text || [],
          isOpenNow: place.opening_hours?.isOpen?.() ?? null,
          reviews: place.reviews?.slice(0, 5).map(r => ({
            author: r.author_name,
            rating: r.rating,
            text: r.text,
            time: r.relative_time_description
          })) || []
        })
      } else {
        reject(new Error(`Place details failed: ${status}`))
      }
    })
  })
}

/**
 * Autocomplete search for places
 * @param {string} input - Search query
 * @param {string} types - Restrict to types: '(cities)' for cities only
 * @returns {Promise<Array>} Predictions
 */
export function autocompletePlaces(input, types = '(cities)') {
  return new Promise((resolve, reject) => {
    if (!window.google) { reject(new Error('Google Maps not loaded')); return }
    
    const service = new window.google.maps.places.AutocompleteService()
    service.getPlacePredictions({
      input,
      types: [types],
      componentRestrictions: { country: 'in' } // Restrict to India
    }, (predictions, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        resolve(predictions.map(p => ({
          placeId: p.place_id,
          description: p.description,
          mainText: p.structured_formatting.main_text,
          secondaryText: p.structured_formatting.secondary_text
        })))
      } else {
        resolve([])
      }
    })
  })
}
```

### 6.2 — Google Directions API Wrapper (`src/utils/directionsApi.js`)

```javascript
/**
 * Get route directions between two points
 * @param {Object} origin - { lat, lng }
 * @param {Object} destination - { lat, lng }
 * @param {string} travelMode - 'DRIVING' or 'TRANSIT'
 * @returns {Promise<Object>} Route details
 */
export function getDirections(origin, destination, travelMode = 'DRIVING') {
  return new Promise((resolve, reject) => {
    if (!window.google) { reject(new Error('Google Maps not loaded')); return }
    
    const directionsService = new window.google.maps.DirectionsService()
    directionsService.route({
      origin,
      destination,
      travelMode: window.google.maps.TravelMode[travelMode]
    }, (result, status) => {
      if (status === 'OK') {
        const route = result.routes[0]
        const leg = route.legs[0]
        resolve({
          distance: leg.distance.text,          // "1,234 km"
          distanceValue: leg.distance.value,     // meters
          duration: leg.duration.text,           // "15 hours 30 mins"
          durationValue: leg.duration.value,     // seconds
          startAddress: leg.start_address,
          endAddress: leg.end_address,
          polyline: route.overview_polyline,      // encoded polyline
          steps: leg.steps.map(s => ({
            instruction: s.instructions,
            distance: s.distance.text,
            duration: s.duration.text
          })),
          bounds: route.bounds                    // for map fitting
        })
      } else {
        reject(new Error(`Directions failed: ${status}`))
      }
    })
  })
}
```

### 6.3 — Wikipedia API Wrapper (`src/utils/wikiApi.js`)

```javascript
const WIKI_API = 'https://en.wikipedia.org/api/rest_v1/page/summary'

/**
 * Get Wikipedia summary for a destination or landmark
 * @param {string} title - Wikipedia article title (e.g., "Goa", "Taj Mahal")
 * @returns {Promise<Object>} { title, description, extract, thumbnail }
 */
export async function getWikiSummary(title) {
  try {
    const encodedTitle = encodeURIComponent(title.replace(/ /g, '_'))
    const response = await fetch(`${WIKI_API}/${encodedTitle}`)
    
    if (!response.ok) throw new Error('Wikipedia article not found')
    
    const data = await response.json()
    return {
      title: data.title,
      description: data.description || '',
      extract: data.extract || '',                    // Full paragraph summary
      extractShort: data.extract_html ? 
        data.extract.substring(0, 200) + '...' : '',  // Short version
      thumbnail: data.thumbnail?.source || null,       // Image URL
      pageUrl: data.content_urls?.desktop?.page || ''  // Link to full article
    }
  } catch (error) {
    console.warn(`Wikipedia fetch failed for "${title}":`, error)
    return {
      title,
      description: '',
      extract: 'Description not available.',
      extractShort: 'Description not available.',
      thumbnail: null,
      pageUrl: ''
    }
  }
}

/**
 * Get summaries for multiple places at once
 * @param {string[]} titles - Array of Wikipedia titles
 * @returns {Promise<Object>} Map of title → summary
 */
export async function getMultipleWikiSummaries(titles) {
  const results = {}
  const promises = titles.map(async (title) => {
    results[title] = await getWikiSummary(title)
  })
  await Promise.allSettled(promises)
  return results
}
```

### 6.4 — Weather API Wrapper (`src/utils/weatherApi.js`)

```javascript
const METEO_API = 'https://api.open-meteo.com/v1/forecast'

/**
 * Get weather forecast for coordinates and date range
 * @param {number} lat
 * @param {number} lng
 * @param {string} startDate - YYYY-MM-DD
 * @param {string} endDate - YYYY-MM-DD
 * @returns {Promise<Array>} Array of daily forecast objects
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

/**
 * Map WMO weather codes to human-readable conditions
 */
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

/**
 * Map weather codes to icon names (for WeatherIcon component in Phase 11)
 */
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

/**
 * Generate travel tips based on weather forecast
 * @param {Array} forecast - Array from getWeatherForecast
 * @returns {Array<string>} Travel tips
 */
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
  
  // Find best sightseeing day
  const bestDay = forecast.reduce((best, day) => 
    (day.rainChance < best.rainChance) ? day : best
  , forecast[0])
  if (bestDay) tips.push(`🌤️ Best day for sightseeing: ${bestDay.date} (${bestDay.rainChance}% rain chance)`)
  
  return tips
}
```

### 6.5 — Places Data Hook (`src/hooks/usePlaces.js`)

```javascript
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
```

### 6.6 — Entry Fees Data (`src/data/entryFees.js`)

Curated data for major landmarks. Structure:
```javascript
export const entryFees = {
  agra: [
    { name: 'Taj Mahal', indianFee: 50, foreignerFee: 1100, childFee: 0, note: 'Free for children under 15', timings: '6:00 AM - 6:30 PM (Closed on Fridays)' },
    { name: 'Agra Fort', indianFee: 35, foreignerFee: 550, childFee: 0, timings: '6:00 AM - 6:00 PM' },
    { name: 'Fatehpur Sikri', indianFee: 40, foreignerFee: 510, childFee: 0, timings: '6:00 AM - 6:00 PM' }
  ],
  jaipur: [
    { name: 'Amber Fort', indianFee: 100, foreignerFee: 500, childFee: 10, timings: '8:00 AM - 5:30 PM' },
    { name: 'Hawa Mahal', indianFee: 50, foreignerFee: 200, childFee: 0, timings: '9:00 AM - 4:30 PM' },
    { name: 'City Palace', indianFee: 200, foreignerFee: 700, childFee: 100, timings: '9:30 AM - 5:00 PM' }
  ],
  // ... all 15 destinations, 3-5 landmarks each
  // Include: goa, manali, varanasi, kerala, udaipur, rishikesh, shimla,
  //          darjeeling, hyderabad, mysore, ooty, andaman, ladakh
}
```

### 6.7 — Local Food Data (`src/data/localFood.js`)

```javascript
export const localFood = {
  hyderabad: [
    { name: 'Hyderabadi Biryani', type: 'non-veg', estimatedCost: 250, description: 'Fragrant basmati rice layered with spiced meat, slow-cooked to perfection', mustTry: true },
    { name: 'Haleem', type: 'non-veg', estimatedCost: 150, description: 'Slow-cooked stew of wheat, lentils, and meat with aromatic spices', mustTry: true },
    { name: 'Irani Chai', type: 'veg', estimatedCost: 30, description: 'Creamy, sweet tea served in traditional Irani cafes', mustTry: true },
    { name: 'Double Ka Meetha', type: 'veg', estimatedCost: 80, description: 'Bread pudding soaked in saffron milk with dry fruits', mustTry: false },
    { name: 'Lukhmi', type: 'non-veg', estimatedCost: 60, description: 'Flaky pastry filled with spiced minced meat', mustTry: false }
  ],
  goa: [
    { name: 'Fish Curry Rice', type: 'non-veg', estimatedCost: 200, description: 'Tangy coconut-based fish curry, a Goan staple', mustTry: true },
    { name: 'Bebinca', type: 'veg', estimatedCost: 120, description: 'Traditional multi-layered Goan dessert', mustTry: true },
    // ...
  ],
  // ... all 15 destinations, 3-5 dishes each
}
```

### 6.8 — Souvenirs Data (`src/data/souvenirs.js`)

```javascript
export const souvenirs = {
  jaipur: [
    { name: 'Block Print Textiles', description: 'Hand-stamped cotton fabrics with traditional Rajasthani patterns', estimatedPrice: '500-2000', category: 'textile' },
    { name: 'Blue Pottery', description: 'Distinctive turquoise glazed pottery unique to Jaipur', estimatedPrice: '300-1500', category: 'craft' },
    { name: 'Kundan Jewelry', description: 'Traditional Rajasthani jewelry with gemstone settings', estimatedPrice: '500-5000', category: 'jewelry' },
    { name: 'Mojari (Juttis)', description: 'Handcrafted embroidered leather shoes', estimatedPrice: '400-1200', category: 'footwear' }
  ],
  // ... all 15 destinations, 3-4 items each
}
```

### 6.9 — Safety Data (`src/data/safety.js`)

```javascript
export const safetyData = {
  goa: {
    score: 78,
    level: 'Safe',
    emergencyContacts: {
      police: '100',
      ambulance: '102',
      fire: '101',
      touristHelpline: '1800-111-363',
      localPolice: '0832-2421961',
      womenHelpline: '1091'
    },
    precautions: [
      'Keep valuables secure at beach areas',
      'Use licensed taxis, especially at night',
      'Be cautious of strong sea currents during monsoon',
      'Carry ID proof at all times',
      'Use mosquito repellent, especially during evenings'
    ],
    scamTips: [
      'Negotiate taxi fares before the ride or use meter',
      'Be wary of extremely cheap water sports deals',
      'Verify restaurant bills carefully during peak season',
      'Avoid buying from aggressive touts at tourist spots'
    ],
    nightSafety: 'Moderate',
    nightSafetyNote: 'Popular tourist areas like Calangute and Baga are generally safe at night. Avoid isolated beaches after dark.'
  },
  // ... all 15 destinations
}
```

### 6.10 — Transport Cost Data (`src/data/transport.js`)

```javascript
export const transportCosts = {
  // Format: 'source-destination': { flight, train, bus }
  'delhi-goa': {
    flight: { budget: 3500, standard: 5500, premium: 9000, duration: '2h 30m' },
    train: { sleeper: 800, ac3: 1400, ac2: 2100, ac1: 3500, duration: '26h' },
    bus: { ordinary: 1200, volvo: 1800, luxury: 2500, duration: '28h' }
  },
  'delhi-jaipur': {
    flight: { budget: 2500, standard: 4000, premium: 7000, duration: '1h' },
    train: { sleeper: 250, ac3: 500, ac2: 800, ac1: 1400, duration: '4h 30m' },
    bus: { ordinary: 400, volvo: 800, luxury: 1200, duration: '5h 30m' }
  },
  'mumbai-goa': {
    flight: { budget: 2500, standard: 4000, premium: 6500, duration: '1h 10m' },
    train: { sleeper: 400, ac3: 800, ac2: 1200, ac1: 2000, duration: '10h' },
    bus: { ordinary: 600, volvo: 1000, luxury: 1500, duration: '12h' }
  },
  // ... cover major routes from 8 source cities to 15 destinations
  // At minimum: all 8 sources to top 5 destinations = 40 routes
  // Include realistic ₹ prices and durations
}

export const localTransport = {
  goa: { autoPerKm: 15, taxiPerKm: 20, localBus: 15, dailyEstimate: 500 },
  jaipur: { autoPerKm: 10, taxiPerKm: 15, localBus: 10, dailyEstimate: 400 },
  manali: { autoPerKm: 0, taxiPerKm: 25, localBus: 20, dailyEstimate: 600 },
  // ... all 15 destinations
}

/**
 * Get transport cost between two cities
 * @param {string} from - source city id
 * @param {string} to - destination city id
 * @returns {Object|null} Transport options or null
 */
export function getTransportCost(from, to) {
  const key = `${from.toLowerCase()}-${to.toLowerCase()}`
  const reverseKey = `${to.toLowerCase()}-${from.toLowerCase()}`
  return transportCosts[key] || transportCosts[reverseKey] || null
}
```

### 6.11 — Crowd Data (`src/data/crowd.js`)

```javascript
export const crowdData = {
  goa: {
    peakMonths: [11, 12, 1],         // Nov, Dec, Jan (month numbers)
    moderateMonths: [2, 3, 10],       // Feb, Mar, Oct
    offPeakMonths: [4, 5, 6, 7, 8, 9], // Apr-Sep (monsoon)
    festivals: [
      { name: 'Christmas & New Year', month: 12, crowdLevel: 'extreme' },
      { name: 'Carnival', month: 2, crowdLevel: 'high' },
      { name: 'Sunburn Festival', month: 12, crowdLevel: 'high' }
    ],
    weekendMultiplier: 1.3,   // 30% more crowd on weekends
    bestHours: '7:00 AM - 10:00 AM',
    bestDays: ['Tuesday', 'Wednesday', 'Thursday']
  },
  // ... all 15 destinations
}
```

### 6.12 — Budget Calculator (`src/utils/budgetCalculator.js`)

```javascript
import { getTransportCost, localTransport } from '../data/transport'
import { destinations } from '../data/destinations'
import { entryFees } from '../data/entryFees'

/**
 * Calculate complete estimated trip budget
 * @param {Object} params
 * @returns {Object} Budget breakdown
 */
export function calculateTotalBudget({
  sourceId, destinationId, days, travelers,
  budgetTier = 'standard',       // 'budget' | 'standard' | 'premium'
  transportMode = 'train',       // 'flight' | 'train' | 'bus'
  transportTier = 'ac3',         // varies by mode
  roundTrip = true
}) {
  const destination = destinations.find(d => d.id === destinationId)
  if (!destination) return null

  const transport = getTransportCost(sourceId, destinationId)
  
  // Transport cost
  let transportCost = 0
  if (transport && transport[transportMode]) {
    transportCost = transport[transportMode][transportTier] || 0
    if (roundTrip) transportCost *= 2
    transportCost *= travelers
  }

  // Accommodation (per night × nights × rooms needed)
  const nights = Math.max(days - 1, 1)
  const accommodationPerNight = {
    budget: 800, standard: 2500, premium: 6000
  }[budgetTier]
  const rooms = Math.ceil(travelers / 2) // 2 per room
  const accommodationCost = accommodationPerNight * nights * rooms

  // Food (daily per person)
  const foodPerDay = {
    budget: 500, standard: 1000, premium: 2500
  }[budgetTier]
  const foodCost = foodPerDay * days * travelers

  // Attractions (estimate based on entry fees)
  const fees = entryFees[destinationId] || []
  const attractionsCost = fees.reduce((sum, a) => sum + a.indianFee, 0) * travelers

  // Local transport
  const localCost = (localTransport[destinationId]?.dailyEstimate || 400) * days

  // Shopping estimate
  const shoppingCost = {
    budget: 500, standard: 2000, premium: 5000
  }[budgetTier] * travelers

  // Subtotal
  const subtotal = transportCost + accommodationCost + foodCost + attractionsCost + localCost + shoppingCost

  // Emergency buffer (10%)
  const emergencyBuffer = Math.round(subtotal * 0.1)

  const total = subtotal + emergencyBuffer

  return {
    breakdown: {
      transport: transportCost,
      accommodation: accommodationCost,
      food: foodCost,
      attractions: attractionsCost,
      localTransport: localCost,
      shopping: shoppingCost,
      emergency: emergencyBuffer
    },
    total,
    perPerson: Math.round(total / travelers),
    dailyAverage: Math.round(total / days),
    nights,
    rooms
  }
}
```

### 6.13 — Crowd Predictor (`src/utils/crowdPredictor.js`)

```javascript
import { crowdData } from '../data/crowd'

/**
 * Predict crowd level for a destination on a given date
 * @param {string} destinationId
 * @param {string} dateStr - YYYY-MM-DD
 * @returns {Object} { level, color, suggestion }
 */
export function predictCrowd(destinationId, dateStr) {
  const data = crowdData[destinationId]
  if (!data) return { level: 'Unknown', color: 'gray', suggestion: '' }

  const date = new Date(dateStr)
  const month = date.getMonth() + 1 // 1-12
  const dayOfWeek = date.getDay()   // 0=Sun, 6=Sat
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6

  let level = 'Low'
  let score = 1

  // Month-based
  if (data.peakMonths.includes(month)) { level = 'High'; score = 3 }
  else if (data.moderateMonths.includes(month)) { level = 'Moderate'; score = 2 }

  // Weekend boost
  if (isWeekend && score < 3) { score = Math.min(score + 1, 3) }

  // Festival check
  const festival = data.festivals.find(f => f.month === month)
  if (festival && festival.crowdLevel === 'extreme') { score = 3; level = 'Very High' }
  else if (festival && festival.crowdLevel === 'high') { score = 3; level = 'High' }

  // Final level
  if (score === 1) level = 'Low'
  else if (score === 2) level = 'Moderate'
  else level = 'High'

  const colors = { Low: 'var(--success)', Moderate: 'var(--warning)', High: 'var(--danger)', 'Very High': 'var(--danger)' }

  return {
    level,
    score,
    color: colors[level],
    isWeekend,
    festival: festival?.name || null,
    bestHours: data.bestHours,
    bestDays: data.bestDays,
    suggestion: level === 'High' 
      ? `Visit early morning (${data.bestHours}) to avoid crowds` 
      : level === 'Moderate'
      ? `Consider visiting on ${data.bestDays.join(' or ')} for fewer crowds`
      : 'Great time to visit! Low crowds expected.'
  }
}
```

### 6.14 — Date Utilities (`src/utils/dateUtils.js`)

```javascript
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

export function getDaysBetween(startDate, endDate) {
  const start = new Date(startDate)
  const end = new Date(endDate)
  return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
}

export function getDayOfWeek(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', { weekday: 'long' })
}

export function isWeekend(dateStr) {
  const day = new Date(dateStr).getDay()
  return day === 0 || day === 6
}

export function getDateRange(startDate, endDate) {
  const dates = []
  const current = new Date(startDate)
  const end = new Date(endDate)
  while (current <= end) {
    dates.push(current.toISOString().split('T')[0])
    current.setDate(current.getDate() + 1)
  }
  return dates
}
```

---

## Verification

Test each API wrapper individually in the browser console or a temporary test component:

1. **Google Places**: `searchNearbyPlaces(15.2993, 74.124, 'tourist_attraction')` → returns Goa attractions
2. **Directions**: `getDirections({lat:28.61,lng:77.20}, {lat:15.29,lng:74.12})` → returns Delhi→Goa route
3. **Wikipedia**: `getWikiSummary('Goa')` → returns description paragraph
4. **Weather**: `getWeatherForecast(15.29, 74.12, '2026-06-15', '2026-06-20')` → returns forecast array
5. **Budget**: `calculateTotalBudget({sourceId:'delhi', destinationId:'goa', days:4, travelers:2})` → returns budget object
6. **Crowd**: `predictCrowd('goa', '2026-12-25')` → returns "High" (Christmas)
7. **Transport**: `getTransportCost('delhi', 'goa')` → returns flight/train/bus costs

---

## Files Created in This Phase

| File | Purpose |
|------|---------|
| `src/utils/placesApi.js` | Google Places API wrapper (nearby search, details, autocomplete) |
| `src/utils/directionsApi.js` | Google Directions API wrapper |
| `src/utils/wikiApi.js` | Wikipedia API wrapper |
| `src/utils/weatherApi.js` | Open-Meteo weather API wrapper |
| `src/utils/budgetCalculator.js` | Total trip budget estimation |
| `src/utils/crowdPredictor.js` | Crowd level prediction logic |
| `src/utils/dateUtils.js` | Date formatting and calculation helpers |
| `src/hooks/usePlaces.js` | React hook for fetching/caching places |
| `src/data/entryFees.js` | Entry fees for major landmarks (15 destinations) |
| `src/data/localFood.js` | Must-try dishes per destination |
| `src/data/souvenirs.js` | Traditional souvenirs per destination |
| `src/data/safety.js` | Safety scores, emergency contacts, scam tips |
| `src/data/transport.js` | Flight/train/bus cost estimates between cities |
| `src/data/crowd.js` | Crowd patterns, peak months, festivals |

---

## ⚠️ Post-Completion: Update Development Tracker

**After completing ALL tasks in this phase, you MUST update the development tracker file.**

**Tracker file path**: `C:\Users\DEBASMITA\.gemini\antigravity\brain\40db3311-ae3f-417c-aa94-798da60715ab\task.md`

**Updates to make**:
1. In the **Phase Overview table**, change Phase 6 status from `🔴 Not Started` (or `🟡 In Progress`) to `🟢 Completed`
2. In the **Phase 6 section**, check all task checkboxes: change `- [ ]` to `- [x]` for every completed task
3. Update the **Last Updated** date to today's date
4. If Phase 7 is being started next, change Phase 7 status to `🟡 In Progress`

---

## What Comes Next

**Phase 7**: Smart Trip Planner & Route Map — trip planning wizard form, Google Maps route visualization, transport options UI, budget breakdown charts.
