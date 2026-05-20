import { useState, useCallback } from 'react'
import { GoogleMap, useJsApiLoader, DirectionsRenderer, Marker } from '@react-google-maps/api'

const libraries = ['places', 'directions']

const mapStyles = [
  { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'labels', stylers: [{ visibility: 'off' }] }
]

const mapContainerStyle = { width: '100%', height: '100%' }

export default function RouteMap({ source, destination, onDirectionsLoaded }) {
  const [directions, setDirections] = useState(null)

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries
  })

  const onMapLoad = useCallback((map) => {
    if (!source || !destination || !window.google) return

    const directionsService = new window.google.maps.DirectionsService()
    directionsService.route({
      origin: { lat: source.coords[0], lng: source.coords[1] },
      destination: { lat: destination.coords[0], lng: destination.coords[1] },
      travelMode: window.google.maps.TravelMode.DRIVING
    }, (result, status) => {
      if (status === 'OK') {
        setDirections(result)
        const leg = result.routes[0].legs[0]
        onDirectionsLoaded?.({
          distance: leg.distance.text,
          distanceValue: leg.distance.value,
          duration: leg.duration.text,
          durationValue: leg.duration.value
        })
      }
    })
  }, [source, destination, onDirectionsLoaded])

  if (!isLoaded) {
    return (
      <div className="route-map-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)' }}>
        <p style={{ color: 'var(--text-tertiary)' }}>Loading map...</p>
      </div>
    )
  }

  const center = source ? { lat: source.coords[0], lng: source.coords[1] } : { lat: 22.5, lng: 78.9 }

  return (
    <div className="route-map-container">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={5}
        onLoad={onMapLoad}
        options={{ styles: mapStyles, fullscreenControl: true, zoomControl: true, streetViewControl: false, mapTypeControl: false }}
      >
        {directions && <DirectionsRenderer directions={directions} options={{ polylineOptions: { strokeColor: 'var(--primary)', strokeWeight: 4 } }} />}
        {!directions && source && (
          <Marker position={{ lat: source.coords[0], lng: source.coords[1] }} label={{ text: 'S', color: '#fff', fontWeight: 'bold' }} />
        )}
        {!directions && destination && (
          <Marker position={{ lat: destination.coords[0], lng: destination.coords[1] }} label={{ text: 'D', color: '#fff', fontWeight: 'bold' }} />
        )}
      </GoogleMap>
    </div>
  )
}
