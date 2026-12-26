
import { useState, useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  Polyline,
  useMap,
} from 'react-leaflet'
import {
  MapPin,
  Search,
  Navigation,
  Route,
  Clock,
  ArrowLeftRight,
  X,
  LoaderCircle,
  Globe2,
  AlertCircle,
} from 'lucide-react'
import 'leaflet/dist/leaflet.css'

const PHOTON_URL = 'https://photon.komoot.io/api/'
const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving/'

function formatDistance(meters) {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)} km`
  }

  return `${Math.round(meters)} m`
}

function formatDuration(seconds) {
  const minutes = Math.round(seconds / 60)

  if (minutes < 60) {
    return `${minutes} min`
  }

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  return `${hours} hr ${remainingMinutes} min`
}

function getPlaceName(properties) {
  return [
    properties.name,
    properties.street,
    properties.city,
    properties.state,
    properties.country,
  ]
    .filter(Boolean)
    .filter((value, index, array) => array.indexOf(value) === index)
    .join(', ')
}

// Automatically adjusts the map to show the calculated route.
function MapController({ routeCoordinates }) {
  const map = useMap()

  useEffect(() => {
    if (routeCoordinates?.length) {
      map.fitBounds(routeCoordinates, {
        padding: [45, 45],
        maxZoom: 15,
      })
    }

    map.invalidateSize()
  }, [map, routeCoordinates])

  return null
}

function TrafficMap() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')

  const [originLocation, setOriginLocation] = useState(null)
  const [destinationLocation, setDestinationLocation] = useState(null)

  const [routes, setRoutes] = useState([])
  const [selectedRoute, setSelectedRoute] = useState(0)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mapMessage, setMapMessage] = useState('Search for any two places to calculate a route.')

  // Search for a place anywhere in the world using Photon.
  const searchPlace = async (query) => {
    const response = await fetch(
      `${PHOTON_URL}?q=${encodeURIComponent(query)}&limit=5&lang=en`,
      {
        headers: {
          Accept: 'application/json',
        },
      }
    )

    if (!response.ok) {
      throw new Error('Location search is temporarily unavailable.')
    }

    const data = await response.json()

    if (!data.features?.length) {
      throw new Error(`No location found for "${query}". Try a more specific place name.`)
    }

    const feature = data.features[0]
    const [longitude, latitude] = feature.geometry.coordinates

    return {
      name: getPlaceName(feature.properties) || query,
      position: [latitude, longitude],
    }
  }

  // Calculate a driving route using OSRM.
  const calculateRoute = async (start, end) => {
    const [startLat, startLng] = start.position
    const [endLat, endLng] = end.position

    const url =
      `${OSRM_URL}${startLng},${startLat};${endLng},${endLat}` +
      '?overview=full&geometries=geojson&alternatives=true&steps=false'

    const response = await fetch(url)

    if (!response.ok) {
      throw new Error('Unable to calculate the route. Please try again.')
    }

    const data = await response.json()

    if (data.code !== 'Ok' || !data.routes?.length) {
      throw new Error('No driving route was found between these locations.')
    }

    return data.routes.map((route) => ({
      coordinates: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distance: route.distance,
      duration: route.duration,
    }))
  }

  const handleSearch = async (e) => {
    e.preventDefault()

    if (!origin.trim() || !destination.trim()) {
      setError('Please enter both starting location and destination.')
      return
    }

    setLoading(true)
    setError('')
    setRoutes([])
    setOriginLocation(null)
    setDestinationLocation(null)
    setSelectedRoute(0)

    try {
      setMapMessage('Finding your locations...')

      const [start, end] = await Promise.all([
        searchPlace(origin.trim()),
        searchPlace(destination.trim()),
      ])

      setOriginLocation(start)
      setDestinationLocation(end)

      setMapMessage('Calculating the best driving route...')

      const calculatedRoutes = await calculateRoute(start, end)

      setRoutes(calculatedRoutes)
      setMapMessage('Route calculated successfully.')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
      setMapMessage('Unable to calculate route.')
    } finally {
      setLoading(false)
    }
  }

  const handleSwap = () => {
    setOrigin(destination)
    setDestination(origin)
    setRoutes([])
    setOriginLocation(null)
    setDestinationLocation(null)
    setError('')
    setMapMessage('Enter your locations and calculate a route.')
  }

  const handleClear = () => {
    setOrigin('')
    setDestination('')
    setRoutes([])
    setOriginLocation(null)
    setDestinationLocation(null)
    setError('')
    setSelectedRoute(0)
    setMapMessage('Search for any two places to calculate a route.')
  }

  const activeRoute = routes[selectedRoute]
  const mapRouteCoordinates = activeRoute?.coordinates || []

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-pale-sky-100 bg-white px-4 py-4 md:px-5">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
              <Globe2 size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-pale-sky-950">
                Global Interactive Map
              </h3>

              <p className="mt-1 text-xs text-pale-sky-500">
                Search and navigate between locations worldwide
              </p>
            </div>
          </div>

          <span className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Map Available
          </span>

        </div>

        {/* Route Search */}
        <form
          onSubmit={handleSearch}
          className="mt-2 grid grid-cols-1 items-end gap-3 lg:grid-cols-[1fr_auto_1fr_auto]"
        >

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-pale-sky-700">
              Starting Location
            </label>

            <div className="flex items-center gap-2 rounded-xl border border-pale-sky-200 bg-pale-sky-50 px-3">
              <MapPin size={17} className="shrink-0 text-green-600" />

              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Enter any city, address or place"
                className="w-full min-w-0 bg-transparent py-3 text-sm text-pale-sky-950 outline-none"
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            disabled={loading}
            title="Swap locations"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-pale-sky-200 bg-white text-pale-sky-700 transition hover:bg-pale-sky-100 disabled:opacity-50"
          >
            <ArrowLeftRight size={18} />
          </button>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-pale-sky-700">
              Destination
            </label>

            <div className="flex items-center gap-2 rounded-xl border border-pale-sky-200 bg-pale-sky-50 px-3">
              <Navigation size={17} className="shrink-0 text-red-500" />

              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter your destination"
                className="w-full min-w-0 bg-transparent py-3 text-sm text-pale-sky-950 outline-none"
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0353A4] px-5 text-sm font-semibold text-white transition hover:bg-[#003F80] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Search size={17} />
              )}

              {loading ? 'Searching...' : 'Find Route'}
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={loading}
              title="Clear route"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-pale-sky-200 text-pale-sky-600 transition hover:bg-pale-sky-100 disabled:opacity-50"
            >
              <X size={18} />
            </button>
          </div>

        </form>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

      </div>

      {/* Route Summary */}
      {activeRoute && (
        <div className="grid grid-cols-1 gap-3 border-b border-pale-sky-100 bg-pale-sky-50 p-4 sm:grid-cols-2">

          <div className="flex items-center gap-3 rounded-xl border border-pale-sky-100 bg-white p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
              <Route size={19} />
            </div>

            <div>
              <p className="text-xs text-pale-sky-500">Route Distance</p>
              <p className="text-lg font-bold text-pale-sky-950">
                {formatDistance(activeRoute.distance)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-pale-sky-100 bg-white p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-700">
              <Clock size={19} />
            </div>

            <div>
              <p className="text-xs text-pale-sky-500">
                Estimated Driving Time
              </p>
              <p className="text-lg font-bold text-pale-sky-950">
                {formatDuration(activeRoute.duration)}
              </p>
            </div>
          </div>

          {routes.length > 1 && (
            <div className="flex flex-wrap gap-2 sm:col-span-2">
              {routes.map((route, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedRoute(index)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                    selectedRoute === index
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-pale-sky-200 bg-white text-pale-sky-700 hover:bg-pale-sky-100'
                  }`}
                >
                  Route {index + 1} · {formatDistance(route.distance)}
                </button>
              ))}
            </div>
          )}

        </div>
      )}

      {/* Map */}
      <div className="relative z-0 h-[380px] w-full sm:h-[480px] lg:h-[560px]">

        <MapContainer
          center={[20, 0]}
          zoom={2}
          minZoom={2}
          maxZoom={19}
          scrollWheelZoom={true}
          className="h-full w-full"
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />

          <MapController routeCoordinates={mapRouteCoordinates} />

          {/* Alternative routes */}
          {routes.map((route, index) =>
            index !== selectedRoute ? (
              <Polyline
                key={`alternative-${index}`}
                positions={route.coordinates}
                pathOptions={{
                  color: '#94A3B8',
                  weight: 5,
                  opacity: 0.7,
                  dashArray: '8 8',
                }}
              />
            ) : null
          )}

          {/* Selected route */}
          {activeRoute && (
            <Polyline
              positions={activeRoute.coordinates}
              pathOptions={{
                color: '#2563EB',
                weight: 6,
                opacity: 0.9,
              }}
            />
          )}

          {/* Starting location */}
          {originLocation && (
            <CircleMarker
              center={originLocation.position}
              radius={9}
              pathOptions={{
                color: '#ffffff',
                weight: 3,
                fillColor: '#16A34A',
                fillOpacity: 1,
              }}
            >
              <Popup>
                <strong>Starting Location</strong>
                <br />
                {originLocation.name}
              </Popup>
            </CircleMarker>
          )}

          {/* Destination */}
          {destinationLocation && (
            <CircleMarker
              center={destinationLocation.position}
              radius={9}
              pathOptions={{
                color: '#ffffff',
                weight: 3,
                fillColor: '#DC2626',
                fillOpacity: 1,
              }}
            >
              <Popup>
                <strong>Destination</strong>
                <br />
                {destinationLocation.name}
              </Popup>
            </CircleMarker>
          )}

        </MapContainer>

        {/* Map status */}
        <div className="absolute bottom-4 left-4 z-[1000] max-w-[85%] rounded-xl border border-white/70 bg-white/95 px-3 py-2 shadow-lg backdrop-blur">
          <div className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            {loading ? (
              <LoaderCircle size={15} className="animate-spin text-blue-600" />
            ) : (
              <Globe2 size={15} className="text-blue-600" />
            )}
            <span>{mapMessage}</span>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-pale-sky-100 bg-pale-sky-50 px-4 py-4 md:px-5">

        <div className="flex flex-wrap items-center gap-4">

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            Start
          </span>

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            Destination
          </span>

          <span className="flex items-center gap-2 text-xs font-medium text-pale-sky-700">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
            Calculated Route
          </span>

        </div>

        <span className="text-[10px] text-pale-sky-400">
          OpenStreetMap · Photon · OSRM
        </span>

      </div>

    </div>
  )
}

export default TrafficMap
