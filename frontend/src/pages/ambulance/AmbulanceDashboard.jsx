
import { useState } from 'react'
import {
  Ambulance,
  MapPin,
  Clock,
  User,
  Navigation,
  CheckCircle,
  XCircle,
  Activity,
  Menu,
  X,
  Phone,
  ClipboardList,
} from 'lucide-react'

function AmbulanceDashboard() {
  const [availability, setAvailability] = useState('Available')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // DEMO REQUESTS - backend connection will be added later
  const [requests, setRequests] = useState([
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
  ])

  const activeStatuses = [
    'Accepted',
    'Dispatched',
    'Patient Picked Up',
    'Reached Hospital',
  ]

  const pendingCount = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const activeCount = requests.filter(
    (request) => activeStatuses.includes(request.status)
  ).length

  const completedCount = requests.filter(
    (request) => request.status === 'Completed'
  ).length

  const acceptedCount = requests.filter(
    (request) => request.status !== 'Pending' &&
      request.status !== 'Rejected'
  ).length

  const updateRequest = (id, status) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? { ...request, status }
          : request
      )
    )
  }

  const acceptRequest = (id) => {
    if (availability === 'Busy' || activeCount > 0) {
      return
    }

    updateRequest(id, 'Accepted')
    setAvailability('Busy')
  }

  const rejectRequest = (id) => {
    updateRequest(id, 'Rejected')
  }

  const updateTripStatus = (id, status) => {
    updateRequest(id, status)

    if (status === 'Completed') {
      setAvailability('Available')
    }
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-orange-100 text-orange-700'
      case 'Rejected':
        return 'bg-red-100 text-red-700'
      case 'Completed':
        return 'bg-green-100 text-green-700'
      case 'Accepted':
        return 'bg-blue-100 text-blue-700'
      case 'Dispatched':
        return 'bg-indigo-100 text-indigo-700'
      case 'Patient Picked Up':
        return 'bg-purple-100 text-purple-700'
      case 'Reached Hospital':
        return 'bg-teal-100 text-teal-700'
      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  const getNextAction = (request) => {
    switch (request.status) {
      case 'Accepted':
        return {
          label: 'Ambulance Dispatched',
          nextStatus: 'Dispatched',
          style: 'bg-blue-600 hover:bg-blue-700',
        }

      case 'Dispatched':
        return {
          label: 'Patient Picked Up',
          nextStatus: 'Patient Picked Up',
          style: 'bg-purple-600 hover:bg-purple-700',
        }

      case 'Patient Picked Up':
        return {
          label: 'Reached Hospital',
          nextStatus: 'Reached Hospital',
          style: 'bg-orange-600 hover:bg-orange-700',
        }

      case 'Reached Hospital':
        return {
          label: 'Complete Trip',
          nextStatus: 'Completed',
          style: 'bg-green-600 hover:bg-green-700',
        }

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="bg-blue-700 text-white p-2 rounded-xl">
              <Ambulance size={27} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-blue-800">
                MediRoute AI
              </h1>
              <p className="text-xs text-slate-500">
                Ambulance Driver Portal
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
              Ambulance Driver
            </span>

            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              D
            </div>
          </div>

          <button
            className="md:hidden text-slate-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t p-4 bg-white">
            <p className="text-sm font-semibold text-blue-700">
              Ambulance Driver
            </p>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto p-5 md:p-8">

        {/* WELCOME */}
        <section className="mb-8">
          <p className="text-sm font-semibold text-blue-700 mb-2">
            DRIVER CONTROL PANEL
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            Welcome, Ambulance Driver!
          </h2>

          <p className="text-slate-500 mt-2">
            Manage emergency requests and patient transportation.
          </p>
        </section>

        {/* AVAILABILITY */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

            <div>
              <div className="flex items-center gap-2">
                <Activity className="text-blue-700" size={22} />

                <h3 className="font-bold text-lg text-slate-800">
                  Driver Availability
                </h3>
              </div>

              <p className="text-sm text-slate-500 mt-2">
                Manage your current ambulance availability.
              </p>

              <p className="mt-4 text-sm text-slate-600">
                Current Status:
                <span className={`ml-2 font-bold ${
                  availability === 'Available'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}>
                  {availability}
                </span>
              </p>
            </div>

            <div className="flex gap-3">

              <button
                onClick={() => {
                  if (activeCount === 0) {
                    setAvailability('Available')
                  }
                }}
                disabled={activeCount > 0}
                className={`px-5 py-3 rounded-lg font-semibold transition ${
                  availability === 'Available'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                } disabled:opacity-50`}
              >
                Available
              </button>

              <button
                onClick={() => setAvailability('Busy')}
                className={`px-5 py-3 rounded-lg font-semibold transition ${
                  availability === 'Busy'
                    ? 'bg-red-600 text-white'
                    : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                Busy
              </button>

            </div>
          </div>

          {activeCount > 0 && (
            <p className="mt-4 text-xs text-orange-700 bg-orange-50 p-3 rounded-lg">
              You have an active emergency trip. Complete it before becoming available again.
            </p>
          )}

        </section>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <Ambulance className="text-blue-600" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Ambulance ID
            </p>

            <h3 className="text-xl font-bold text-slate-800 mt-1">
              AMB-101
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <ClipboardList className="text-blue-600" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Accepted Requests
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {acceptedCount}
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <Clock className="text-orange-500" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Pending Requests
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {pendingCount}
            </h3>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
            <CheckCircle className="text-green-600" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Completed Trips
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {completedCount}
            </h3>
          </div>

        </section>

        {/* EMERGENCY REQUESTS */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-50 text-red-600 p-3 rounded-xl">
              <Ambulance size={25} />
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-bold text-slate-800">
                Emergency Requests
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Review requests and manage emergency trips.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            {requests.map((request) => {
              const nextAction = getNextAction(request)

              return (
                <div
                  key={request.id}
                  className="border border-slate-200 rounded-xl p-5 hover:border-blue-200 transition"
                >

                  {/* REQUEST HEADER */}
                  <div className="flex flex-wrap justify-between items-start gap-3">

                    <div>
                      <h3 className="font-bold text-slate-800">
                        Emergency Request #{request.id}
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        {request.patient}
                      </p>
                    </div>

                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(request.status)}`}>
                      {request.status}
                    </span>

                  </div>

                  {/* REQUEST DETAILS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">

                    <div className="flex gap-3 items-center">
                      <MapPin className="text-blue-600 shrink-0" size={21} />

                      <div>
                        <p className="text-xs text-slate-400">
                          Pickup Location
                        </p>

                        <p className="text-sm font-semibold text-slate-700">
                          {request.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-center">
                      <Navigation className="text-green-600 shrink-0" size={21} />

                      <div>
                        <p className="text-xs text-slate-400">
                          Destination Hospital
                        </p>

                        <p className="text-sm font-semibold text-slate-700">
                          {request.destination}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-center">
                      <Clock className="text-orange-500 shrink-0" size={21} />

                      <div>
                        <p className="text-xs text-slate-400">
                          Distance
                        </p>

                        <p className="text-sm font-semibold text-slate-700">
                          {request.distance}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-center">
                      <User className="text-purple-600 shrink-0" size={21} />

                      <div>
                        <p className="text-xs text-slate-400">
                          Patient
                        </p>

                        <p className="text-sm font-semibold text-slate-700">
                          {request.patient}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* PENDING REQUEST ACTIONS */}
                  {request.status === 'Pending' && (
                    <div className="flex flex-wrap gap-3 mt-6">

                      <button
                        disabled={availability === 'Busy' || activeCount > 0}
                        onClick={() => acceptRequest(request.id)}
                        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                      >
                        <CheckCircle size={17} />
                        Accept Request
                      </button>

                      <button
                        onClick={() => rejectRequest(request.id)}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                      >
                        <XCircle size={17} />
                        Reject Request
                      </button>

                    </div>
                  )}

                  {/* ACTIVE TRIP ACTION */}
                  {nextAction && (
                    <div className="mt-6">

                      <p className="text-sm text-blue-700 font-medium mb-3">
                        Update your emergency trip progress:
                      </p>

                      <button
                        onClick={() =>
                          updateTripStatus(
                            request.id,
                            nextAction.nextStatus
                          )
                        }
                        className={`text-white px-5 py-3 rounded-lg text-sm font-semibold transition ${nextAction.style}`}
                      >
                        {nextAction.label}
                      </button>

                    </div>
                  )}

                  {/* COMPLETED */}
                  {request.status === 'Completed' && (
                    <div className="mt-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle size={19} />
                      Emergency trip completed successfully.
                    </div>
                  )}

                  {/* REJECTED */}
                  {request.status === 'Rejected' && (
                    <div className="mt-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-center gap-2 text-sm font-semibold">
                      <XCircle size={19} />
                      This emergency request was rejected.
                    </div>
                  )}

                </div>
              )
            })}

            {/* EMPTY STATE */}
            {requests.length === 0 && (
              <div className="text-center py-12">
                <Ambulance
                  size={42}
                  className="mx-auto text-slate-300"
                />

                <h3 className="font-bold text-slate-700 mt-4">
                  No Emergency Requests
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  New emergency requests will appear here.
                </p>
              </div>
            )}

          </div>
        </section>

        {/* FOOTER */}
        <footer className="text-center text-xs text-slate-400 mt-8 pb-4">
          MediRoute AI | Ambulance Emergency Response System
          <p className="mt-1">
            Frontend demonstration — sample data only.
          </p>
        </footer>

      </main>
    </div>
  )
}

export default AmbulanceDashboard
