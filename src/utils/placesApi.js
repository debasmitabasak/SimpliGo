// Google Places API wrapper
// Requires Google Maps JavaScript API to be loaded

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
 * @param {number} lat
 * @param {number} lng
 * @param {string} type - 'tourist_attraction', 'restaurant', 'lodging', 'shopping_mall'
 * @param {number} radius - Search radius in meters (default 10000 = 10km)
 * @returns {Promise<Array>}
 */
export function searchNearbyPlaces(lat, lng, type, radius = 10000) {
  return new Promise((resolve, reject) => {
    const service = initPlacesService()
    if (!service) { resolve([]); return }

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
        resolve([])
      }
    })
  })
}

/**
 * Get detailed info about a specific place
 * @param {string} placeId - Google Place ID
 * @returns {Promise<Object>}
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
 * Autocomplete search for places (restricted to India)
 * @param {string} input - Search query
 * @param {string} types - Restrict to types: '(cities)' for cities only
 * @returns {Promise<Array>}
 */
export function autocompletePlaces(input, types = '(cities)') {
  return new Promise((resolve) => {
    if (!window.google) { resolve([]); return }

    const service = new window.google.maps.places.AutocompleteService()
    service.getPlacePredictions({
      input,
      types: [types],
      componentRestrictions: { country: 'in' }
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
