import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Polyline, Tooltip } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useNavigate } from 'react-router-dom'
import {
  Ambulance, Check, CheckCircle, ClipboardList, Clock, LogOut,
  Menu, Navigation, Phone, ShieldCheck, X, XCircle,
} from 'lucide-react'

// DEMO REQUESTS - backend connection will be added later
const initialRequests = [
  { id: 1, patient: 'Emergency Patient 01', location: 'MG Road, Kochi', destination: 'Aster Medcity', distance: '4.5 km', status: 'Pending', phone: '9876543210' },
  { id: 2, patient: 'Emergency Patient 02', location: 'Edappally Junction', destination: 'Amrita Hospital', distance: '3.2 km', status: 'Pending', phone: '9876543211' },
]

// Approximate demo coordinates
const places = {
  'MG Road, Kochi': [9.9816, 76.2999],
  'Edappally Junction': [10.0261, 76.308],
  'Aster Medcity': [10.0446, 76.279],
  'Amrita Hospital': [10.0329, 76.2933],
}

// Keeps trip progress after a page refresh
function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

function TripMap({ request }) {
  const from = places[request.location]
  const to = places[request.destination]
  if (!from || !to) return null

  return (
    <div className="relative z-0 h-64 mt-5 rounded-xl overflow-hidden">
      <MapContainer key={request.id} bounds={[from, to]} boundsOptions={{ padding: [45, 45] }} scrollWheelZoom={false} className="w-full h-full">
        <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={[from, to]} pathOptions={{ color: '#366096', dashArray: '8 8' }} />
        {[[from, '#366096', 'Pickup'], [to, '#dc2626', 'Hospital']].map(([position, color, label]) => (
          <CircleMarker key={label} center={position} radius={9} pathOptions={{ color: '#fff', weight: 3, fillColor: color, fillOpacity: 1 }}>
            <Tooltip permanent direction="top">{label}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}

const steps = ['Accepted', 'Dispatched', 'Patient Picked Up', 'Reached Hospital', 'Completed']
const nextLabels = ['Ambulance Dispatched', 'Patient Picked Up', 'Reached Hospital', 'Complete Trip']

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-800',
  Rejected: 'bg-red-100 text-red-700',
  Completed: 'bg-green-100 text-green-700',
}

const card = 'bg-white rounded-2xl border border-pale-sky-100 shadow-sm'

function AmbulanceDashboard() {
  const navigate = useNavigate()
  const [availability, setAvailability] = useSaved('ambulance-availability', 'Available')
  const [menuOpen, setMenuOpen] = useState(false)
  const [requests, setRequests] = useSaved('ambulance-requests', initialRequests)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2500)
    return () => clearTimeout(timer)
  }, [notice])

  const count = (test) => requests.filter(test).length
  const activeCount = count((r) => steps.slice(0, 4).includes(r.status))

  const stats = [
    { label: 'Ambulance ID', value: 'AMB-101', icon: Ambulance },
    { label: 'Accepted Requests', value: count((r) => steps.includes(r.status)), icon: ClipboardList },
    { label: 'Pending Requests', value: count((r) => r.status === 'Pending'), icon: Clock },
    { label: 'Completed Trips', value: count((r) => r.status === 'Completed'), icon: CheckCircle },
  ]

  const updateRequest = (id, status) => {
    setRequests((list) => list.map((r) => (r.id === id ? { ...r, status } : r)))
    setNotice(`Request #${id}: ${status}`)
  }

  const acceptRequest = (id) => {
    if (availability === 'Busy' || activeCount > 0) return
    updateRequest(id, 'Accepted')
    setAvailability('Busy')
  }

  const updateTripStatus = (id, status) => {
    updateRequest(id, status)
    if (status === 'Completed') setAvailability('Available')
  }

  // Current trip first, otherwise the next pending request
  const current =
    requests.find((r) => steps.slice(0, 4).includes(r.status)) ||
    requests.find((r) => r.status === 'Pending')
  const ordered = current ? [current, ...requests.filter((r) => r !== current)] : requests

  const logout = () => navigate('/login', { replace: true })

  const account = (
    <>
      <span className="text-sm font-semibold text-pale-sky-200">Ambulance Driver</span>
      <button onClick={() => navigate('/change-password')} className="text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
        Change password
      </button>
      <button onClick={logout} className="flex items-center gap-2 text-sm px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
        <LogOut size={16} /> Logout
      </button>
    </>
  )

  return (
    <div className="min-h-screen bg-pale-sky-50 text-pale-sky-900">
      <div className="bg-pale-sky-950 text-white pb-20">
        <header className="border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 h-18 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-pale-sky-600"><ShieldCheck size={24} /></div>
              <div>
                <p className="font-bold text-lg leading-tight">IntelliTraffic</p>
                <p className="text-xs text-pale-sky-300">Ambulance Driver Portal</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4">{account}</div>
            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden flex justify-between items-center px-5 pb-4">{account}</div>
          )}
        </header>

        {/* Welcome and availability */}
        <section className="max-w-6xl mx-auto px-5 pt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome, Ambulance Driver!</h1>
            <p className="text-pale-sky-300 mt-1">Manage emergency requests and patient transportation.</p>
          </div>
          <div>
            <p className="text-sm text-pale-sky-300 mb-2">
              Current status:{' '}
              <span className={`font-bold ${availability === 'Available' ? 'text-green-400' : 'text-red-400'}`}>{availability}</span>
            </p>
            <div className="inline-flex p-1 rounded-xl bg-white/10">
              {['Available', 'Busy'].map((value) => (
                <button
                  key={value}
                  onClick={() => setAvailability(value)}
                  disabled={value === 'Available' && activeCount > 0}
                  className={`px-6 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40 ${
                    availability === value
                      ? value === 'Available' ? 'bg-green-600' : 'bg-red-600'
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

      <main className="max-w-6xl mx-auto px-5 -mt-12 pb-8">
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className={`${card} p-5 flex items-center justify-between gap-2`}>
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="text-2xl font-bold mt-1">{value}</p>
              </div>
              <Icon size={26} className="text-pale-sky-500 shrink-0" />
            </div>
          ))}
        </section>

        {activeCount > 0 && (
          <p className="mt-5 text-sm text-amber-800 bg-amber-50 border border-amber-200 p-4 rounded-xl">
            You have an active emergency trip. Complete it before becoming available again.
          </p>
        )}

        <h2 className="text-xl font-bold mt-8">Emergency Requests</h2>
        <p className="text-sm text-slate-500 mb-4">Review requests and manage emergency trips.</p>

        {requests.length === 0 && (
          <div className={`${card} text-center py-12`}>
            <Ambulance size={42} className="mx-auto text-pale-sky-300" />
            <h3 className="font-bold mt-4">No Emergency Requests</h3>
            <p className="text-sm text-slate-500 mt-2">New emergency requests will appear here.</p>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-5 items-start">
          {ordered.map((request) => {
            const featured = request === current
            const stage = steps.indexOf(request.status)
            const active = stage >= 0 && stage < 4

            return (
              <article key={request.id} className={`${card} p-6 overflow-hidden ${featured ? 'lg:col-span-2 shadow-md' : ''}`}>
                <div className={`flex justify-between items-start gap-3 ${featured ? `-m-6 mb-0 px-6 py-5 text-white ${active ? 'bg-pale-sky-800' : 'bg-red-600'}` : ''}`}>
                  <div>
                    <h3 className="font-bold">Emergency Request #{request.id}</h3>
                    <p className={`text-sm ${featured ? 'text-white/80' : 'text-slate-500'}`}>Patient: {request.patient}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusStyles[request.status] || 'bg-pale-sky-100 text-pale-sky-700'}`}>
                    {request.status}
                  </span>
                </div>

                {/* Route */}
                <div className="mt-5 rounded-xl bg-pale-sky-50 p-4 flex gap-4">
                  <div className="flex flex-col items-center py-1.5">
                    <span className="w-3 h-3 rounded-full border-2 border-pale-sky-600" />
                    <span className="flex-1 border-l-2 border-dashed border-pale-sky-300" />
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-xs text-slate-500">Pickup Location</p>
                      <p className="text-sm font-semibold">{request.location}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Destination Hospital</p>
                      <p className="text-sm font-semibold">{request.destination}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Distance</p>
                    <p className="font-bold">{request.distance}</p>
                  </div>
                </div>

                {featured && <TripMap request={request} />}

                {request.status === 'Pending' && (
                  <div className="flex gap-3 mt-5">
                    <button onClick={() => acceptRequest(request.id)} disabled={availability === 'Busy' || activeCount > 0} className="primary-button flex-1">
                      <CheckCircle size={17} /> Accept Request
                    </button>
                    <button onClick={() => updateRequest(request.id, 'Rejected')} className="soft-button !text-red-600">
                      <XCircle size={17} /> Reject Request
                    </button>
                  </div>
                )}

                {active && (
                  <div className="mt-5">
                    <ol className="grid grid-cols-5 text-center mb-5">
                      {steps.map((step, i) => (
                        <li key={step}>
                          <div className="relative flex justify-center">
                            {i > 0 && <span className={`absolute right-1/2 top-4 w-full h-0.5 ${i <= stage ? 'bg-pale-sky-600' : 'bg-pale-sky-100'}`} />}
                            <span className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= stage ? 'bg-pale-sky-600 text-white' : 'bg-pale-sky-100 text-pale-sky-600'}`}>
                              {i <= stage ? <Check size={15} /> : i + 1}
                            </span>
                          </div>
                          <p className="hidden sm:block text-xs text-slate-500 mt-2">{step}</p>
                        </li>
                      ))}
                    </ol>
                    <p className="text-sm text-slate-500 mb-3">Update your emergency trip progress:</p>
                    <div className="flex flex-wrap gap-3">
                      <button onClick={() => updateTripStatus(request.id, steps[stage + 1])} className="primary-button flex-1">
                        <Ambulance size={17} /> {nextLabels[stage]}
                      </button>
                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                          `${stage < 2 ? request.location : request.destination}, Kochi`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="soft-button"
                      >
                        <Navigation size={17} /> Navigate
                      </a>
                      <a href={`tel:${request.phone}`} className="soft-button">
                        <Phone size={17} /> Call
                      </a>
                    </div>
                  </div>
                )}

                {request.status === 'Completed' && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                    <CheckCircle size={18} /> Emergency trip completed successfully.
                  </p>
                )}

                {request.status === 'Rejected' && (
                  <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
                    <XCircle size={18} /> This emergency request was rejected.
                  </p>
                )}
              </article>
            )
          })}
        </div>

        <footer className="text-center text-xs text-slate-400 mt-8">
          IntelliTraffic AI | Ambulance Emergency Response System
          <p className="mt-1">Sample data</p>
        </footer>
      </main>

      {notice && (
        <div role="status" className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 whitespace-nowrap rounded-xl bg-pale-sky-950 px-5 py-3 text-sm font-semibold text-white shadow-xl animate-fade-in">
          <CheckCircle size={17} className="text-green-400" /> {notice}
        </div>
      )}
    </div>
  )
}

export default AmbulanceDashboard