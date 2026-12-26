
import { useEffect, useRef, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Tooltip,
  useMap,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useNavigate } from 'react-router-dom'

import {
  Ambulance,
  Check,
  CheckCircle,
  ClipboardList,
  Clock,
  LogOut,
  Menu,
  Navigation,
  Phone,
  ShieldCheck,
  X,
  XCircle,
  MapPin,
  LocateFixed,
  AlertTriangle,
  Route,
  Timer,
  RefreshCw,
} from 'lucide-react'

// ============================================
// DEMO EMERGENCY REQUESTS
// ============================================

const initialRequests = [
  {
    id: 1,
    patient: 'Emergency Patient 01',
    location: 'MG Road, Kochi',
    destination: 'Aster Medcity',
    distance: '4.5 km',
    status: 'Pending',
    phone: '9876543210',
  },
  {
    id: 2,
    patient: 'Emergency Patient 02',
    location: 'Edappally Junction',
    destination: 'Amrita Hospital',
    distance: '3.2 km',
    status: 'Pending',
    phone: '9876543211',
  },
]

// Approximate demo coordinates
const places = {
  'MG Road, Kochi': [9.9816, 76.2999],
  'Edappally Junction': [10.0261, 76.308],
  'Aster Medcity': [10.0446, 76.279],
  'Amrita Hospital': [10.0329, 76.2933],
}

const steps = [
  'Accepted',
  'Dispatched',
  'Patient Picked Up',
  'Reached Hospital',
  'Completed',
]

const nextLabels = [
  'Ambulance Dispatched',
  'Patient Picked Up',
  'Reached Hospital',
  'Complete Trip',
]

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-800',
  Rejected: 'bg-red-100 text-red-700',
  Completed: 'bg-green-100 text-green-700',
}

const card =
  'bg-white rounded-2xl border border-pale-sky-100 shadow-sm'

// ============================================
// LOCAL STORAGE
// ============================================

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

// ============================================
// DISTANCE CALCULATION
// ============================================

function calculateDistance(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371

  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  )
}

// ============================================
// MAP FOLLOW COMPONENT
// ============================================

function MapFollower({ position }) {
  const map = useMap()

  useEffect(() => {
    if (position) {
      map.setView(position, Math.max(map.getZoom(), 15), {
        animate: true,
        duration: 0.8,
      })
    }
  }, [position, map])

  return null
}

// ============================================
// LIVE GPS NAVIGATION MAP
// ============================================

function RouteMap({ request }) {
  const destination = places[request.destination]

  const [gpsPosition, setGpsPosition] = useState(null)
  const [routePosition, setRoutePosition] = useState(null)

  const [route, setRoute] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [gpsStatus, setGpsStatus] = useState('Waiting for GPS')
  const [accuracy, setAccuracy] = useState(null)

  const watchIdRef = useRef(null)
  const lastRouteUpdateRef = useRef(null)
  const lastRouteTimeRef = useRef(0)
  const requestControllerRef = useRef(null)

  // ------------------------------------------
  // START REAL GPS TRACKING
  // ------------------------------------------

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      setLoading(false)
      return
    }

    setGpsStatus('Requesting location permission')

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const currentPosition = [
          position.coords.latitude,
          position.coords.longitude,
        ]

        setGpsPosition(currentPosition)
        setAccuracy(Math.round(position.coords.accuracy))
        setGpsStatus('GPS connected')

        const now = Date.now()

        const previous = lastRouteUpdateRef.current

        const movedDistance = previous
          ? calculateDistance(
              previous[0],
              previous[1],
              currentPosition[0],
              currentPosition[1]
            )
          : Infinity

        // Recalculate route after meaningful movement.
        // Avoid sending too many requests to the public OSRM server.
        if (
          !previous ||
          (movedDistance >= 0.1 &&
            now - lastRouteTimeRef.current >= 8000)
        ) {
          lastRouteUpdateRef.current = currentPosition
          lastRouteTimeRef.current = now
          setRoutePosition(currentPosition)
        }
      },
      (err) => {
        setLoading(false)

        if (err.code === 1) {
          setGpsStatus('Permission denied')
          setError(
            'Location permission was denied. Allow location access in Safari settings and try again.'
          )
        } else if (err.code === 2) {
          setGpsStatus('Location unavailable')
          setError('Your current GPS location could not be determined.')
        } else if (err.code === 3) {
          setGpsStatus('GPS timeout')
          setError('GPS is taking too long. Please try again.')
        } else {
          setGpsStatus('GPS error')
          setError('Unable to access your current location.')
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 20000,
      }
    )

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }

      if (requestControllerRef.current) {
        requestControllerRef.current.abort()
      }
    }
  }, [])

  // ------------------------------------------
  // OSRM LIVE ROUTE CALCULATION
  // ------------------------------------------

  useEffect(() => {
    if (!routePosition || !destination) return

    const controller = new AbortController()

    if (requestControllerRef.current) {
      requestControllerRef.current.abort()
    }

    requestControllerRef.current = controller

    async function fetchRoute() {
      try {
        setLoading(true)
        setError('')

        const [lat, lng] = routePosition
        const [destLat, destLng] = destination

        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${lng},${lat};${destLng},${destLat}` +
          `?overview=full&geometries=geojson&alternatives=true`

        const response = await fetch(url, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to connect to the routing service.')
        }

        const data = await response.json()

        if (data.code !== 'Ok' || !data.routes?.length) {
          throw new Error('No driving route found to the hospital.')
        }

        const selectedRoute = data.routes[0]

        const coordinates =
          selectedRoute.geometry.coordinates.map(
            ([longitude, latitude]) => [latitude, longitude]
          )

        setRoute({
          coordinates,
          distance: selectedRoute.distance / 1000,
          duration: selectedRoute.duration / 60,
          alternatives: data.routes.length,
        })
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Route calculation failed.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchRoute()

    return () => controller.abort()
  }, [routePosition, destination])

  if (!destination) {
    return (
      <div className="mt-5 p-5 bg-red-50 text-red-700 rounded-xl">
        Hospital coordinates are unavailable.
      </div>
    )
  }

  const formatDistance = (distance) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)} m`
    }

    return `${distance.toFixed(2)} km`
  }

  return (
    <div className="mt-5 rounded-2xl overflow-hidden border border-pale-sky-200 bg-white">

      {/* NAVIGATION HEADER */}

      <div className="p-4 border-b border-pale-sky-100">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>
            <div className="flex items-center gap-2">
              <Navigation size={19} className="text-blue-600" />

              <h3 className="font-bold text-pale-sky-950">
                Live Ambulance Navigation
              </h3>
            </div>

            <p className="text-xs text-slate-500 mt-1">
              Live GPS tracking to {request.destination}
            </p>
          </div>

          <span
            className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
              gpsPosition
                ? 'bg-green-100 text-green-700'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {gpsPosition ? '● LIVE GPS' : '● CONNECTING'}
          </span>

        </div>

        {/* GPS STATUS */}

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">

          <span className="flex items-center gap-1.5">
            <LocateFixed size={14} />
            {gpsStatus}
          </span>

          {accuracy !== null && (
            <span>
              GPS accuracy: approximately {accuracy} m
            </span>
          )}

        </div>

      </div>

      {/* NAVIGATION STATISTICS */}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-pale-sky-50">

        <div className="bg-white rounded-xl p-3">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <Route size={15} />
            Remaining distance
          </div>

          <p className="font-bold text-xl mt-2 text-pale-sky-950">
            {route ? formatDistance(route.distance) : '--'}
          </p>
        </div>

        <div className="bg-white rounded-xl p-3">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <Timer size={15} />
            Estimated arrival
          </div>

          <p className="font-bold text-xl mt-2 text-pale-sky-950">
            {route ? `${Math.ceil(route.duration)} min` : '--'}
          </p>
        </div>

        <div className="bg-white rounded-xl p-3 col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <RefreshCw size={15} />
            Route status
          </div>

          <p className="font-bold text-sm mt-2 text-green-700">
            {loading
              ? 'Updating route...'
              : route
                ? 'Route calculated'
                : 'Waiting for GPS'}
          </p>
        </div>

      </div>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="m-4 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3">
          <AlertTriangle
            size={20}
            className="text-red-600 shrink-0"
          />

          <div>
            <p className="text-sm font-semibold text-red-700">
              Navigation issue
            </p>

            <p className="text-xs text-red-600 mt-1">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* MAP */}

      <div className="h-80 sm:h-[450px] w-full relative z-0">

        {gpsPosition ? (
          <MapContainer
            key={`live-map-${request.id}`}
            center={gpsPosition}
            zoom={15}
            scrollWheelZoom={true}
            className="w-full h-full"
          >
            <MapFollower position={gpsPosition} />

            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* LIVE GPS MARKER */}

            <CircleMarker
              center={gpsPosition}
              radius={10}
              pathOptions={{
                color: '#ffffff',
                weight: 3,
                fillColor: '#2563eb',
                fillOpacity: 1,
              }}
            >
              <Tooltip permanent direction="top">
                Ambulance - You are here
              </Tooltip>
            </CircleMarker>

            {/* LIVE ROUTE */}

            {route && (
              <Polyline
                positions={route.coordinates}
                pathOptions={{
                  color: '#2563eb',
                  weight: 6,
                  opacity: 0.9,
                }}
              />
            )}

            {/* DESTINATION */}

            <CircleMarker
              center={destination}
              radius={10}
              pathOptions={{
                color: '#ffffff',
                weight: 3,
                fillColor: '#dc2626',
                fillOpacity: 1,
              }}
            >
              <Tooltip permanent direction="top">
                Hospital
              </Tooltip>
            </CircleMarker>

          </MapContainer>
        ) : (
          <div className="h-full flex flex-col items-center justify-center bg-pale-sky-50 text-center p-6">

            <LocateFixed
              size={38}
              className="text-blue-600 animate-pulse mb-3"
            />

            <p className="font-semibold text-pale-sky-900">
              Waiting for your GPS location
            </p>

            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Allow location access in Safari. Your live position will appear here automatically.
            </p>

          </div>
        )}

      </div>

      {/* MAP FOOTER */}

      <div className="p-4 bg-white border-t border-pale-sky-100">

        <div className="flex flex-wrap gap-4 text-xs text-slate-500">

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-600" />
            Ambulance location
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-600" />
            Destination hospital
          </span>

          <span className="flex items-center gap-2">
            <span className="w-3 h-1 bg-blue-600 rounded" />
            Driving route
          </span>

        </div>

        <p className="text-xs text-slate-400 mt-3">
          GPS provided by your device. Routes calculated using OSRM.
          Map data © OpenStreetMap contributors.
        </p>

      </div>

    </div>
  )
}

// ============================================
// AMBULANCE DASHBOARD
// ============================================

function AmbulanceDashboard() {
  const navigate = useNavigate()

  const [availability, setAvailability] = useSaved(
    'ambulance-availability',
    'Available'
  )

  const [requests, setRequests] = useSaved(
    'ambulance-requests',
    initialRequests
  )

  const [menuOpen, setMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [navigatingRequestId, setNavigatingRequestId] =
    useState(null)

  useEffect(() => {
    if (!notice) return

    const timer = setTimeout(() => setNotice(''), 2500)

    return () => clearTimeout(timer)
  }, [notice])

  const count = (test) => requests.filter(test).length

  const activeCount = count((r) =>
    steps.slice(0, 4).includes(r.status)
  )

  const stats = [
    {
      label: 'Ambulance ID',
      value: 'AMB-101',
      icon: Ambulance,
    },
    {
      label: 'Accepted Requests',
      value: count((r) => steps.includes(r.status)),
      icon: ClipboardList,
    },
    {
      label: 'Pending Requests',
      value: count((r) => r.status === 'Pending'),
      icon: Clock,
    },
    {
      label: 'Completed Trips',
      value: count((r) => r.status === 'Completed'),
      icon: CheckCircle,
    },
  ]

  const updateRequest = (id, status) => {
    setRequests((list) =>
      list.map((r) =>
        r.id === id ? { ...r, status } : r
      )
    )

    setNotice(`Request #${id}: ${status}`)
  }

  const acceptRequest = (id) => {
    if (availability === 'Busy' || activeCount > 0) return

    updateRequest(id, 'Accepted')
    setAvailability('Busy')
  }

  const updateTripStatus = (id, status) => {
    updateRequest(id, status)

    if (status === 'Completed') {
      setAvailability('Available')
      setNavigatingRequestId(null)
    }
  }

  const current =
    requests.find((r) =>
      steps.slice(0, 4).includes(r.status)
    ) ||
    requests.find((r) => r.status === 'Pending')

  const ordered = current
    ? [current, ...requests.filter((r) => r !== current)]
    : requests

  const logout = () => {
    setNavigatingRequestId(null)
    navigate('/login', { replace: true })
  }

  const account = (
    <>
      <span className="text-sm font-semibold text-pale-sky-200">
        Ambulance Driver
      </span>

      <button
        onClick={() => navigate('/change-password')}
        className="text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20"
      >
        Change password
      </button>

      <button
        onClick={logout}
        className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20"
      >
        <LogOut size={16} />
        Logout
      </button>
    </>
  )

  return (
    <div className="min-h-screen bg-pale-sky-50 text-pale-sky-900">

      {/* HEADER */}

      <div className="bg-pale-sky-950 text-white pb-20">

        <header className="border-b border-white/10">

          <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-pale-sky-600">
                <ShieldCheck size={24} />
              </div>

              <div>
                <p className="font-bold text-lg leading-tight">
                  IntelliTraffic
                </p>

                <p className="text-xs text-pale-sky-300">
                  Ambulance Driver Portal
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-4">
              {account}
            </div>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>

          {menuOpen && (
            <div className="md:hidden flex flex-wrap gap-3 items-center px-5 pb-4">
              {account}
            </div>
          )}

        </header>

        {/* WELCOME */}

        <section className="max-w-6xl mx-auto px-5 pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-5">

          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Welcome, Ambulance Driver!
            </h1>

            <p className="text-pale-sky-300 mt-1">
              Manage emergency requests and patient transportation.
            </p>
          </div>

          {/* AVAILABILITY */}

          <div>
            <p className="text-sm text-pale-sky-300 mb-2">
              Current status:{' '}

              <span
                className={`font-bold ${
                  availability === 'Available'
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {availability}
              </span>
            </p>

            <div className="inline-flex p-1 rounded-xl bg-white/10">

              {['Available', 'Busy'].map((value) => (
                <button
                  key={value}
                  onClick={() => setAvailability(value)}
                  disabled={
                    value === 'Available' && activeCount > 0
                  }
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40 ${
                    availability === value
                      ? value === 'Available'
                        ? 'bg-green-600'
                        : 'bg-red-600'
                      : 'text-pale-sky-200'
                  }`}
                >
                  {value}
                </button>
              ))}

            </div>
          </div>

        </section>
      </div>

      {/* MAIN CONTENT */}

      <main className="max-w-6xl mx-auto px-5 -mt-12 pb-8">

        {/* STATISTICS */}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className={`${card} p-5 flex items-center justify-between gap-2`}
            >
              <div>
                <p className="text-sm text-slate-500">
                  {label}
                </p>

                <p className="text-2xl font-bold mt-1">
                  {value}
                </p>
              </div>

              <Icon
                size={26}
                className="text-pale-sky-500 shrink-0"
              />
            </div>
          ))}

        </section>

        {/* ACTIVE TRIP NOTICE */}

        {activeCount > 0 && (
          <p className="mt-5 text-sm text-amber-800 bg-amber-50 border border-amber-200 p-4 rounded-xl">
            You have an active emergency trip. Complete it before becoming available again.
          </p>
        )}

        {/* REQUEST HEADING */}

        <h2 className="text-xl font-bold mt-8">
          Emergency Requests
        </h2>

        <p className="text-sm text-slate-500 mb-4">
          Review requests and manage emergency trips.
        </p>

        {/* EMPTY STATE */}

        {requests.length === 0 && (
          <div className={`${card} text-center py-12`}>
            <Ambulance
              size={42}
              className="mx-auto text-pale-sky-300"
            />

            <h3 className="font-bold mt-4">
              No Emergency Requests
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              New emergency requests will appear here.
            </p>
          </div>
        )}

        {/* REQUEST CARDS */}

        <div className="grid lg:grid-cols-2 gap-5 items-start">

          {ordered.map((request) => {
            const featured = request === current
            const stage = steps.indexOf(request.status)
            const active = stage >= 0 && stage < 4

            return (
              <article
                key={request.id}
                className={`${card} p-6 overflow-hidden ${
                  featured ? 'lg:col-span-2 shadow-md' : ''
                }`}
              >

                {/* REQUEST HEADER */}

                <div
                  className={`flex justify-between items-start gap-3 ${
                    featured
                      ? `-m-6 mb-0 px-6 py-5 text-white ${
                          active
                            ? 'bg-pale-sky-800'
                            : 'bg-red-600'
                        }`
                      : ''
                  }`}
                >
                  <div>
                    <h3 className="font-bold">
                      Emergency Request #{request.id}
                    </h3>

                    <p
                      className={`text-sm ${
                        featured
                          ? 'text-white/80'
                          : 'text-slate-500'
                      }`}
                    >
                      Patient: {request.patient}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      statusStyles[request.status] ||
                      'bg-pale-sky-100 text-pale-sky-700'
                    }`}
                  >
                    {request.status}
                  </span>
                </div>

                {/* ROUTE DETAILS */}

                <div className="mt-5 rounded-xl bg-pale-sky-50 p-4 flex gap-4">

                  <div className="flex flex-col items-center py-1.5">
                    <span className="w-3 h-3 rounded-full border-2 border-pale-sky-600" />

                    <span className="flex-1 border-l-2 border-dashed border-pale-sky-300" />

                    <span className="w-3 h-3 rounded-full bg-red-500" />
                  </div>

                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Pickup Location
                      </p>

                      <p className="text-sm font-semibold">
                        {request.location}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Destination Hospital
                      </p>

                      <p className="text-sm font-semibold">
                        {request.destination}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">
                      Estimated distance
                    </p>

                    <p className="font-bold">
                      {request.distance}
                    </p>
                  </div>

                </div>

                {/* LIVE GPS MAP */}

                {navigatingRequestId === request.id && (
                  <RouteMap request={request} />
                )}

                {/* PENDING REQUEST */}

                {request.status === 'Pending' && (
                  <div className="flex flex-wrap gap-3 mt-5">

                    <button
                      onClick={() => acceptRequest(request.id)}
                      disabled={
                        availability === 'Busy' || activeCount > 0
                      }
                      className="primary-button flex-1 disabled:opacity-50"
                    >
                      <CheckCircle size={17} />
                      Accept Request
                    </button>

                    <button
                      onClick={() =>
                        updateRequest(request.id, 'Rejected')
                      }
                      className="soft-button !text-red-600"
                    >
                      <XCircle size={17} />
                      Reject Request
                    </button>

                  </div>
                )}

                {/* ACTIVE TRIP */}

                {active && (
                  <div className="mt-5">

                    {/* TRIP PROGRESS */}

                    <ol className="grid grid-cols-5 text-center mb-5">

                      {steps.map((step, i) => (
                        <li key={step}>

                          <div className="relative flex justify-center">

                            {i > 0 && (
                              <span
                                className={`absolute right-1/2 top-4 w-full h-0.5 ${
                                  i <= stage
                                    ? 'bg-pale-sky-600'
                                    : 'bg-pale-sky-100'
                                }`}
                              />
                            )}

                            <span
                              className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                i <= stage
                                  ? 'bg-pale-sky-600 text-white'
                                  : 'bg-pale-sky-100 text-pale-sky-600'
                              }`}
                            >
                              {i <= stage ? (
                                <Check size={15} />
                              ) : (
                                i + 1
                              )}
                            </span>

                          </div>

                          <p className="hidden sm:block text-xs text-slate-500 mt-2">
                            {step}
                          </p>

                        </li>
                      ))}

                    </ol>

                    <p className="text-sm text-slate-500 mb-3">
                      Update your emergency trip progress:
                    </p>

                    {/* TRIP ACTIONS */}

                    <div className="flex flex-wrap gap-3">

                      <button
                        onClick={() =>
                          updateTripStatus(
                            request.id,
                            steps[stage + 1]
                          )
                        }
                        className="primary-button flex-1"
                      >
                        <Ambulance size={17} />
                        {nextLabels[stage]}
                      </button>

                      {/* NAVIGATION */}

                      <button
                        type="button"
                        onClick={() =>
                          setNavigatingRequestId((current) =>
                            current === request.id
                              ? null
                              : request.id
                          )
                        }
                        className="soft-button"
                      >
                        <Navigation size={17} />

                        {navigatingRequestId === request.id
                          ? 'Stop Navigation'
                          : 'Navigate'}
                      </button>

                      {/* CALL */}

                      <a
                        href={`tel:${request.phone}`}
                        className="soft-button"
                      >
                        <Phone size={17} />
                        Call
                      </a>

                    </div>

                  </div>
                )}

                {/* COMPLETED */}

                {request.status === 'Completed' && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                    <CheckCircle size={18} />
                    Emergency trip completed successfully.
                  </p>
                )}

                {/* REJECTED */}

                {request.status === 'Rejected' && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
                    <XCircle size={18} />
                    This emergency request was rejected.
                  </p>
                )}

              </article>
            )
          })}

        </div>

        {/* FOOTER */}

        <footer className="text-center text-xs text-slate-400 mt-8">
          IntelliTraffic AI | Ambulance Emergency Response System

          <p className="mt-1">
            GPS navigation powered by Leaflet, OpenStreetMap and OSRM.
          </p>
        </footer>

      </main>

      {/* NOTIFICATION */}

      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 whitespace-nowrap rounded-xl bg-pale-sky-950 px-5 py-3 text-sm font-semibold text-white shadow-xl"
        >
          <CheckCircle
            size={17}
            className="text-green-400"
          />

          {notice}
        </div>
      )}

    </div>
  )
}

export default AmbulanceDashboard
