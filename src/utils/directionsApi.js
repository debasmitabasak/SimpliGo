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
          distance: leg.distance.text,
          distanceValue: leg.distance.value,
          duration: leg.duration.text,
          durationValue: leg.duration.value,
          startAddress: leg.start_address,
          endAddress: leg.end_address,
          polyline: route.overview_polyline,
          steps: leg.steps.map(s => ({
            instruction: s.instructions,
            distance: s.distance.text,
            duration: s.duration.text
          })),
          bounds: route.bounds
        })
      } else {
        reject(new Error(`Directions failed: ${status}`))
      }
    })
  })
}
