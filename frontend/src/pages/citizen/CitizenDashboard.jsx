
import { useState } from 'react'
import TrafficMap from '../../components/TrafficMap'

import {
  MapPin,
  Navigation,
  AlertTriangle,
  Clock,
  Car,
  Bell,
  Search,
  ShieldCheck,
  CheckCircle,
  Route,
  Activity,
  Menu,
  X
} from 'lucide-react'

function CitizenDashboard() {
  const [report, setReport] = useState({
    location: '',
    incidentType: 'Accident',
    description: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [startLocation, setStartLocation] = useState('')
  const [destination, setDestination] = useState('')
  const [routeResult, setRouteResult] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!report.location.trim()) {
      alert('Please enter the incident location.')
      return
    }

    setSubmitted(true)

    setReport({
      location: '',
      incidentType: 'Accident',
      description: ''
    })
  }

  const trafficData = [
    {
      road: 'MG Road',
      status: 'Heavy Traffic',
      color: 'bg-red-100 text-red-700',
      dot: 'bg-red-500'
    },
    {
      road: 'Edappally Junction',
      status: 'Moderate Traffic',
      color: 'bg-orange-100 text-orange-700',
      dot: 'bg-orange-500'
    },
    {
      road: 'Vyttila Junction',
      status: 'Heavy Traffic',
      color: 'bg-red-100 text-red-700',
      dot: 'bg-red-500'
    },
    {
      road: 'Kaloor Junction',
      status: 'Free Flow',
      color: 'bg-green-100 text-green-700',
      dot: 'bg-green-500'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navigation Bar */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="bg-blue-700 p-2 rounded-xl">
              <ShieldCheck size={25} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold text-blue-900">
                IntelliTraffic AI
              </h1>
              <p className="text-xs text-slate-500">
                Public Citizen Portal
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <button
              type="button"
              className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
              title="Notifications"
            >
              <Bell size={21} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-semibold">
              Citizen
            </div>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-slate-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 p-4 bg-white">
            <div className="flex items-center gap-2 text-blue-700 font-semibold">
              <Bell size={18} />
              Notifications
            </div>
            <p className="text-sm text-slate-500 mt-2">
              Citizen Portal
            </p>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto p-5 md:p-8">

        {/* Welcome */}
        <section className="mb-8">
          <p className="text-sm text-blue-700 font-semibold mb-2">
            CITIZEN DASHBOARD
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Welcome, Citizen!
          </h2>

          <p className="text-slate-500 mt-2">
            Monitor traffic, plan your journey and report road incidents.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500 font-medium">
                Traffic Status
              </p>
              <div className="bg-orange-100 p-3 rounded-xl">
                <Car className="text-orange-600" size={22} />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-orange-600 mt-4">
              Moderate
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Sample traffic information
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500 font-medium">
                Active Incidents
              </p>
              <div className="bg-red-100 p-3 rounded-xl">
                <AlertTriangle className="text-red-600" size={22} />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-4">
              08
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Sample reported incidents
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-500 font-medium">
                Average Travel Time
              </p>
              <div className="bg-green-100 p-3 rounded-xl">
                <Clock className="text-green-600" size={22} />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-4">
              25 min
            </h3>

            <p className="text-xs text-slate-400 mt-1">
              Sample estimated journey time
            </p>
          </div>

        </section>

        {/* Journey Planning */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Navigation className="text-blue-700" size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Plan Your Journey
              </h2>
              <p className="text-sm text-slate-500">
                Enter your starting point and destination.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Enter starting location"
              value={startLocation}
              onChange={(e) => {
                setStartLocation(e.target.value)
                setRouteResult(false)
              }}
              className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="text"
              placeholder="Enter destination"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value)
                setRouteResult(false)
              }}
              className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="button"
              onClick={() => {
                if (!startLocation.trim() || !destination.trim()) {
                  alert('Please enter both locations.')
                  return
                }

                setRouteResult(true)
              }}
              className="bg-blue-700 hover:bg-blue-800 text-white rounded-xl p-3 font-semibold flex items-center justify-center gap-2 transition"
            >
              <Search size={19} />
              Find Route
            </button>

          </div>

          {routeResult && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">

              <div className="flex items-center gap-2 text-blue-800">
                <Route size={21} />
                <h3 className="font-bold text-lg">
                  Route Recommendation
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-5">
                <span className="font-semibold text-slate-700">
                  {startLocation}
                </span>

                <Navigation className="text-blue-600" size={19} />

                <span className="font-semibold text-slate-700">
                  {destination}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">

                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-slate-500">
                    Estimated Travel Time
                  </p>
                  <p className="font-bold text-xl text-slate-900 mt-2">
                    25 minutes
                  </p>
                </div>

                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs text-slate-500">
                    Traffic Condition
                  </p>
                  <p className="font-bold text-xl text-orange-600 mt-2">
                    Moderate Traffic
                  </p>
                </div>

              </div>

              <p className="text-xs text-slate-500 mt-4">
                Demo result. Actual route prediction and ETA will be
                connected to the backend.
              </p>

            </div>
          )}

        </section>

        {/* Traffic Map */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-blue-100 p-3 rounded-xl">
              <MapPin className="text-blue-700" size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Traffic Conditions
              </h2>
              <p className="text-sm text-slate-500">
                Sample traffic information in Kochi.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl mb-6">
            <TrafficMap />
          </div>

          <h3 className="font-semibold text-slate-800 mb-4">
            Road Traffic Status
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {trafficData.map((item) => (
              <div
                key={item.road}
                className="flex justify-between items-center border border-slate-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${item.dot}`}></span>

                  <span className="font-medium text-slate-700">
                    {item.road}
                  </span>
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}

          </div>

          <p className="text-xs text-slate-400 mt-4">
            Sample road conditions. Live traffic data is not connected yet.
          </p>

        </section>

        {/* Report Incident */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertTriangle className="text-red-600" size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Report a Road Incident
              </h2>
              <p className="text-sm text-slate-500">
                Inform traffic authorities about road incidents.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Enter incident location"
              value={report.location}
              onChange={(e) => {
                setReport({ ...report, location: e.target.value })
                setSubmitted(false)
              }}
              required
              className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <select
              value={report.incidentType}
              onChange={(e) => {
                setReport({ ...report, incidentType: e.target.value })
                setSubmitted(false)
              }}
              className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:border-blue-600"
            >
              <option>Accident</option>
              <option>Road Block</option>
              <option>Vehicle Breakdown</option>
              <option>Traffic Congestion</option>
              <option>Other</option>
            </select>

            <textarea
              placeholder="Describe the incident (optional)"
              rows="4"
              value={report.description}
              onChange={(e) => {
                setReport({ ...report, description: e.target.value })
                setSubmitted(false)
              }}
              className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition"
            >
              <AlertTriangle size={18} />
              Report Incident
            </button>

            {submitted && (
              <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
                <CheckCircle size={20} />
                <p className="text-sm font-semibold">
                  Demo report submitted successfully!
                </p>
              </div>
            )}

          </form>

          <p className="text-xs text-slate-400 mt-4">
            This is a frontend demonstration. The report is not yet sent to
            traffic authorities.
          </p>

        </section>

        <footer className="text-center text-xs text-slate-400 mt-8 pb-4">
          IntelliTraffic AI | AI-Powered Emergency Mobility & Traffic Intelligence
        </footer>

      </main>
    </div>
  )
}

export default CitizenDashboard
