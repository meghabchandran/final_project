
import { useState } from 'react'
import {
  Ambulance,
  MapPin,
  Clock,
  User,
  Navigation,
  CheckCircle,
  XCircle,
  Phone,
} from 'lucide-react'

function AmbulanceDashboard() {
  const [availability, setAvailability] = useState('Available')

  const [requests, setRequests] = useState([
    {
      id: 1,
      patient: 'Emergency Patient 01',
      location: 'MG Road, Kochi',
      destination: 'Aster Medcity',
      distance: '4.5 km',
      status: 'Pending',
    },
    {
      id: 2,
      patient: 'Emergency Patient 02',
      location: 'Edappally Junction',
      destination: 'Amrita Hospital',
      distance: '3.2 km',
      status: 'Pending',
    },
  ])

  const updateRequest = (id, status) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    )
  }

  const updateTripStatus = (id, status) => {
    updateRequest(id, status)
  }

  const getStatusStyle = (status) => {
    if (status === 'Pending') return 'bg-orange-100 text-orange-700'
    if (status === 'Rejected') return 'bg-red-100 text-red-700'
    if (status === 'Completed') return 'bg-green-100 text-green-700'
    return 'bg-blue-100 text-blue-700'
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-blue-800">
            MediRoute AI
          </h1>
          <p className="text-xs text-slate-500">
            Ambulance Driver Portal
          </p>
        </div>

        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
          Driver
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">

        {/* Welcome */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome, Ambulance Driver!
          </h2>
          <p className="text-slate-500 mt-1">
            Manage emergency requests and patient transportation.
          </p>
        </section>

        {/* Driver Availability */}
        <section className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="font-bold text-lg text-slate-800">
                Driver Availability
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Update your current availability status.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setAvailability('Available')}
                className={`px-5 py-2 rounded-lg font-semibold ${
                  availability === 'Available'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-100 text-green-700'
                }`}
              >
                Available
              </button>

              <button
                onClick={() => setAvailability('Busy')}
                className={`px-5 py-2 rounded-lg font-semibold ${
                  availability === 'Busy'
                    ? 'bg-red-600 text-white'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                Busy
              </button>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-600">
            Current Status:
            <span className={`ml-2 font-bold ${
              availability === 'Available'
                ? 'text-green-600'
                : 'text-red-600'
            }`}>
              {availability}
            </span>
          </p>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <Ambulance className="text-blue-600" size={25} />
            <p className="text-sm text-slate-500 mt-3">
              Ambulance ID
            </p>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              AMB-101
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <CheckCircle className="text-green-600" size={25} />
            <p className="text-sm text-slate-500 mt-3">
              Accepted Requests
            </p>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              {requests.filter((r) =>
                ['Accepted', 'Dispatched', 'Patient Picked Up', 'Reached Hospital'].includes(r.status)
              ).length}
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <Clock className="text-orange-500" size={25} />
            <p className="text-sm text-slate-500 mt-3">
              Pending Requests
            </p>
            <h3 className="text-xl font-bold text-slate-800 mt-1">
              {requests.filter((r) => r.status === 'Pending').length}
            </h3>
          </div>

        </section>

        {/* Emergency Requests */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Ambulance className="text-red-600" size={26} />
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Emergency Requests
              </h2>
              <p className="text-sm text-slate-500">
                Review requests and manage emergency trips.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            {requests.map((request) => (
              <div
                key={request.id}
                className="border border-slate-200 rounded-xl p-5"
              >

                {/* Request Details */}
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Request #{request.id}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {request.patient}
                    </p>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-semibold h-fit ${getStatusStyle(request.status)}`}>
                    {request.status}
                  </span>
                </div>

                {/* Location Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">

                  <div className="flex gap-3 items-center">
                    <MapPin className="text-blue-600" />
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
                    <Navigation className="text-green-600" />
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
                    <Clock className="text-orange-500" />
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
                    <User className="text-purple-600" />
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

                {/* Accept or Reject */}
                {request.status === 'Pending' && (
                  <div className="flex gap-3 mt-5">
                    <button
                      disabled={availability === 'Busy'}
                      onClick={() => updateRequest(request.id, 'Accepted')}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      <CheckCircle size={17} />
                      Accept Request
                    </button>

                    <button
                      onClick={() => updateRequest(request.id, 'Rejected')}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      <XCircle size={17} />
                      Reject
                    </button>
                  </div>
                )}

                {/* Emergency Trip Progress */}
                {request.status === 'Accepted' && (
                  <button
                    onClick={() => updateTripStatus(request.id, 'Dispatched')}
                    className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold"
                  >
                    Ambulance Dispatched
                  </button>
                )}

                {request.status === 'Dispatched' && (
                  <button
                    onClick={() => updateTripStatus(request.id, 'Patient Picked Up')}
                    className="mt-5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg font-semibold"
                  >
                    Patient Picked Up
                  </button>
                )}

                {request.status === 'Patient Picked Up' && (
                  <button
                    onClick={() => updateTripStatus(request.id, 'Reached Hospital')}
                    className="mt-5 bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg font-semibold"
                  >
                    Reached Hospital
                  </button>
                )}

                {request.status === 'Reached Hospital' && (
                  <button
                    onClick={() => updateTripStatus(request.id, 'Completed')}
                    className="mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold"
                  >
                    Complete Trip
                  </button>
                )}

                {request.status === 'Completed' && (
                  <p className="mt-5 text-green-700 font-semibold flex items-center gap-2">
                    <CheckCircle size={18} />
                    Emergency trip completed successfully.
                  </p>
                )}

                {request.status === 'Rejected' && (
                  <p className="mt-5 text-red-600 font-semibold">
                    This request was rejected.
                  </p>
                )}

              </div>
            ))}

          </div>
        </section>

        <p className="text-center text-xs text-slate-400 mt-8">
          MediRoute AI | Ambulance Emergency Response System
        </p>

      </main>
    </div>
  )
}

export default AmbulanceDashboard
