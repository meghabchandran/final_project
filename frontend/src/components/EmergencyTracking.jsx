
import { useState } from 'react'
import {
  Ambulance,
  MapPin,
  Clock,
  Navigation,
  Activity,
  CheckCircle,
  Radio,
  Siren,
  Hospital,
  Route,
} from 'lucide-react'

function EmergencyTracking() {
  const [emergencies, setEmergencies] = useState([
    {
      id: 1,
      ambulance: 'AMB-101',
      location: 'MG Road, Kochi',
      destination: 'Aster Medcity',
      status: 'On the Way',
      eta: '12 minutes',
    },
    {
      id: 2,
      ambulance: 'AMB-102',
      location: 'Edappally, Kochi',
      destination: 'Amrita Hospital',
      status: 'Patient Picked Up',
      eta: '8 minutes',
    },
    {
      id: 3,
      ambulance: 'AMB-103',
      location: 'Vyttila, Kochi',
      destination: 'Medical Trust Hospital',
      status: 'Waiting',
      eta: 'Not available',
    },
  ])

  const updateStatus = (id, status) => {
    setEmergencies((previous) =>
      previous.map((emergency) =>
        emergency.id === id
          ? { ...emergency, status }
          : emergency
      )
    )
  }

  const activeCount = emergencies.filter(
    (emergency) => emergency.status !== 'Completed'
  ).length

  const completedCount = emergencies.filter(
    (emergency) => emergency.status === 'Completed'
  ).length

  const movingCount = emergencies.filter(
    (emergency) =>
      emergency.status === 'On the Way' ||
      emergency.status === 'Patient Picked Up'
  ).length

  const getStatusStyle = (status) => {
    switch (status) {
      case 'On the Way':
        return 'border-blue-200 bg-blue-50 text-blue-700'
      case 'Patient Picked Up':
        return 'border-orange-200 bg-orange-50 text-orange-700'
      case 'Completed':
        return 'border-green-200 bg-green-50 text-green-700'
      default:
        return 'border-amber-200 bg-amber-50 text-amber-700'
    }
  }

  const getStatusDot = (status) => {
    switch (status) {
      case 'On the Way':
        return 'bg-blue-500'
      case 'Patient Picked Up':
        return 'bg-orange-500'
      case 'Completed':
        return 'bg-green-500'
      default:
        return 'bg-amber-500'
    }
  }

  return (
    <section className="rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <Ambulance size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              Emergency Vehicle Tracking
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor active ambulance movements and response status.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-xs font-semibold text-green-700">
            Monitoring Active
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

        <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Active Emergencies
            </p>
            <Activity size={19} className="text-pale-sky-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-pale-sky-950">
            {activeCount.toString().padStart(2, '0')}
          </h3>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Vehicles Moving
            </p>
            <Navigation size={19} className="text-blue-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-pale-sky-950">
            {movingCount.toString().padStart(2, '0')}
          </h3>
        </div>

        <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Completed Trips
            </p>
            <CheckCircle size={19} className="text-green-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-pale-sky-950">
            {completedCount.toString().padStart(2, '0')}
          </h3>
        </div>

      </div>

      {/* Vehicle List Heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-pale-sky-950">
            Ambulance Fleet
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Current emergency response assignments
          </p>
        </div>

        <span className="rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-3 py-2 text-xs font-semibold text-pale-sky-700">
          {emergencies.length} Vehicles
        </span>
      </div>

      {/* Ambulance Cards */}
      <div className="space-y-4">

        {emergencies.map((emergency) => (
          <div
            key={emergency.id}
            className="rounded-xl border border-pale-sky-200 bg-white p-4 transition hover:border-pale-sky-400 hover:shadow-sm sm:p-5"
          >

            {/* Vehicle Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
                  <Ambulance size={22} />
                </div>

                <div>
                  <h4 className="font-bold text-pale-sky-950">
                    {emergency.ambulance}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Emergency response vehicle
                  </p>
                </div>
              </div>

              <span className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${getStatusStyle(emergency.status)}`}>
                <span className={`h-2 w-2 rounded-full ${getStatusDot(emergency.status)}`} />
                {emergency.status}
              </span>

            </div>

            {/* Route Information */}
            <div className="my-5 grid grid-cols-1 gap-4 rounded-xl bg-pale-sky-50/70 p-4 sm:grid-cols-2">

              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-pale-sky-600">
                  <MapPin size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">
                    Current Location
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-pale-sky-950">
                    {emergency.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-pale-sky-600">
                  <Hospital size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">
                    Destination Hospital
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-pale-sky-950">
                    {emergency.destination}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-pale-sky-600">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Estimated Arrival
                  </p>
                  <p className="mt-1 text-sm font-semibold text-pale-sky-950">
                    {emergency.eta}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 text-pale-sky-600">
                  <Route size={18} />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Assignment ID
                  </p>
                  <p className="mt-1 text-sm font-semibold text-pale-sky-950">
                    EMG-{String(emergency.id).padStart(3, '0')}
                  </p>
                </div>
              </div>

            </div>

            {/* Status Controls */}
            <div className="border-t border-pale-sky-100 pt-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Update Vehicle Status
              </p>

              <div className="flex flex-wrap gap-2">

                <button
                  type="button"
                  onClick={() => updateStatus(emergency.id, 'On the Way')}
                  disabled={emergency.status === 'On the Way'}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  On the Way
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus(emergency.id, 'Patient Picked Up')}
                  disabled={emergency.status === 'Patient Picked Up'}
                  className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700 transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Patient Picked Up
                </button>

                <button
                  type="button"
                  onClick={() => updateStatus(emergency.id, 'Completed')}
                  disabled={emergency.status === 'Completed'}
                  className="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Completed
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>

      {/* Empty state */}
      {emergencies.length === 0 && (
        <div className="rounded-xl border border-dashed border-pale-sky-300 bg-pale-sky-50 py-12 text-center">
          <Siren size={35} className="mx-auto mb-3 text-pale-sky-400" />
          <p className="font-semibold text-pale-sky-950">
            No Emergency Vehicles
          </p>
          <p className="mt-2 text-sm text-slate-500">
            There are currently no emergency assignments to display.
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
        <Radio size={14} />
        Emergency Fleet Monitoring · Sample data
      </div>

    </section>
  )
}

export default EmergencyTracking
