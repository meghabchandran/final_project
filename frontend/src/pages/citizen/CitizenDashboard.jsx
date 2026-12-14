
import { useState } from 'react'
import TrafficMap from '../../components/TrafficMap'
import {
  MapPin,
  Navigation,
  AlertTriangle,
  Clock,
  Car,
  Menu,
  Bell,
  Search,
} from 'lucide-react'

function CitizenDashboard() {
  const [report, setReport] = useState({
    location: '',
    incidentType: 'Accident',
    description: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [startLocation, setStartLocation] = useState('')
  const [destination, setDestination] = useState('')
  const [routeResult, setRouteResult] = useState(false)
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
      description: '',
    })
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Top Navigation */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-blue-800">
            IntelliTraffic AI
          </h1>
          <p className="text-xs text-slate-500">
            Public Citizen Portal
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Bell className="text-slate-600" />
          <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
            Citizen
          </div>
        </div>
      </header>

      <main className="p-6 max-w-7xl mx-auto">

        {/* Welcome Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome, Citizen!
          </h2>
          <p className="text-slate-500 mt-1">
            Check traffic conditions, plan your journey and report road incidents.
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500 text-sm">Traffic Status</p>
              <Car className="text-orange-500" />
            </div>
            <h3 className="text-2xl font-bold text-orange-600 mt-3">
              Moderate
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Demo traffic information
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500 text-sm">Active Incidents</p>
              <AlertTriangle className="text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mt-3">
              08
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Reported road incidents
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <div className="flex justify-between">
              <p className="text-slate-500 text-sm">Average Travel Time</p>
              <Clock className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mt-3">
              25 min
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Estimated journey time
            </p>
          </div>

        </section>

       
{/* Route Search */}
<section className="bg-white p-6 rounded-xl shadow-sm mb-8">
  <div className="flex items-center gap-3 mb-5">
    <Navigation className="text-blue-600" size={25} />
    <div>
      <h2 className="font-bold text-lg text-slate-800">
        Plan Your Journey
      </h2>
      <p className="text-sm text-slate-500">
        Find a route before starting your journey.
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
      className="border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
    />

    <input
      type="text"
      placeholder="Enter destination"
      value={destination}
      onChange={(e) => {
        setDestination(e.target.value)
        setRouteResult(false)
      }}
      className="border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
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
      className="bg-blue-700 hover:bg-blue-800 text-white rounded-lg p-3 font-semibold flex items-center justify-center gap-2"
    >
      <Search size={18} />
      Find Route
    </button>
  </div>

  {routeResult && (
    <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
      <h3 className="font-bold text-blue-800 text-lg">
        Route Recommendation
      </h3>

      <div className="flex flex-wrap items-center gap-3 mt-4">
        <span className="font-semibold text-slate-700">
          {startLocation}
        </span>

        <Navigation className="text-blue-600" />

        <span className="font-semibold text-slate-700">
          {destination}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5">
        <div className="bg-white rounded-lg p-3">
          <p className="text-xs text-slate-500">Estimated Travel Time</p>
          <p className="font-bold text-slate-800 mt-1">25 minutes</p>
        </div>

        <div className="bg-white rounded-lg p-3">
          <p className="text-xs text-slate-500">Traffic Condition</p>
          <p className="font-bold text-orange-600 mt-1">Moderate Traffic</p>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-4">
        Demo result. Actual route calculations will be connected to the backend.
      </p>
    </div>
  )}
</section>


        {/* Traffic Information */}
        <section className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <div className="flex items-center gap-3 mb-5">
            <MapPin className="text-blue-600" size={25} />
            <div>
              <h2 className="font-bold text-lg text-slate-800">
                Traffic Conditions
              </h2>
              <p className="text-sm text-slate-500">
                Sample traffic conditions in Kochi.
              </p>
            </div>
            <div className="mb-6 overflow-hidden rounded-xl">
            <TrafficMap />
            </div>
          </div>

          <div className="space-y-4">

            {[
              { road: 'MG Road', status: 'Heavy Traffic', color: 'bg-red-100 text-red-700' },
              { road: 'Edappally Junction', status: 'Moderate Traffic', color: 'bg-orange-100 text-orange-700' },
              { road: 'Vyttila Junction', status: 'Heavy Traffic', color: 'bg-red-100 text-red-700' },
              { road: 'Kaloor Junction', status: 'Free Flow', color: 'bg-green-100 text-green-700' },
            ].map((item) => (
              <div
                key={item.road}
                className="flex justify-between items-center border border-slate-200 rounded-lg p-4"
              >
                <span className="font-medium text-slate-700">
                  {item.road}
                </span>

                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.color}`}>
                  {item.status}
                </span>
              </div>
            ))}

          </div>
        </section>

        {/* Report Incident */}
        <section className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <AlertTriangle className="text-red-600" size={25} />
            <div>
              <h2 className="font-bold text-lg text-slate-800">
                Report a Road Incident
              </h2>
              <p className="text-sm text-slate-500">
                Help authorities respond to road incidents.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Incident location"
              value={report.location}
              onChange={(e) => setReport({ ...report, location: e.target.value })}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            <select
              value={report.incidentType}
              onChange={(e) => setReport({ ...report, incidentType: e.target.value })}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
            >
              <option>Accident</option>
              <option>Road Block</option>
              <option>Vehicle Breakdown</option>
              <option>Traffic Congestion</option>
              <option>Other</option>
            </select>

            <textarea
              placeholder="Describe the incident..."
              rows="4"
              value={report.description}
              onChange={(e) => setReport({ ...report, description: e.target.value })}
              className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
             Report Accident
            </button>

            {submitted && (
              <p className="text-green-600 text-sm font-semibold">
                Demo report submitted successfully!
              </p>
            )}

          </form>
        </section>

        <p className="text-center text-xs text-slate-400 mt-8">
          IntelliTraffic AI | Public Traffic Information Portal
        </p>

      </main>
    </div>
  )
}

export default CitizenDashboard
