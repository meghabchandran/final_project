
import { useState } from 'react'
import {
  Hospital,
  Bed,
  Ambulance,
  Users,
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react'

function HospitalDashboard() {
  const [beds, setBeds] = useState({
    general: 20,
    icu: 5,
    emergency: 8,
  })

  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Emergency Patient 01',
      ambulance: 'AMB-101',
      arrival: 'Expected in 10 minutes',
      status: 'Incoming',
    },
    {
      id: 2,
      name: 'Emergency Patient 02',
      ambulance: 'AMB-102',
      arrival: 'Expected in 5 minutes',
      status: 'Incoming',
    },
  ])

  const updatePatient = (id, status) => {
    setPatients((previous) =>
      previous.map((patient) =>
        patient.id === id ? { ...patient, status } : patient
      )
    )
  }

  const updateBeds = (type, change) => {
    setBeds((previous) => ({
      ...previous,
      [type]: Math.max(0, previous[type] + change),
    }))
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
            Hospital Management Portal
          </p>
        </div>

        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
          Hospital Admin
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">

        {/* Welcome */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome, Hospital Administrator!
          </h2>
          <p className="text-slate-500 mt-1">
            Manage hospital resources and incoming emergency patients.
          </p>
        </section>

        {/* Hospital Profile */}
        <section className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-700 p-4 rounded-xl">
              <Hospital size={30} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Aster Medcity
              </h3>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                <MapPin size={15} />
                Cheranalloor, Kochi
              </p>
              <p className="text-xs text-green-600 font-semibold mt-2">
                Hospital Status: Active
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <Bed className="text-blue-600" size={26} />
            <p className="text-sm text-slate-500 mt-3">
              General Beds Available
            </p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {beds.general}
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <Users className="text-purple-600" size={26} />
            <p className="text-sm text-slate-500 mt-3">
              ICU Beds Available
            </p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {beds.icu}
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm">
            <Ambulance className="text-red-600" size={26} />
            <p className="text-sm text-slate-500 mt-3">
              Emergency Beds Available
            </p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {beds.emergency}
            </h3>
          </div>

        </section>

        {/* Bed Management */}
        <section className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Bed Availability Management
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Update the number of available beds.
            </p>
          </div>

          <div className="space-y-5">

            {[
              { key: 'general', label: 'General Beds' },
              { key: 'icu', label: 'ICU Beds' },
              { key: 'emergency', label: 'Emergency Beds' },
            ].map((bed) => (
              <div
                key={bed.key}
                className="flex flex-wrap justify-between items-center gap-4 border border-slate-200 rounded-lg p-4"
              >
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {bed.label}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Available: {beds[bed.key]}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateBeds(bed.key, -1)}
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-bold"
                  >
                    −
                  </button>

                  <span className="font-bold text-lg w-8 text-center">
                    {beds[bed.key]}
                  </span>

                  <button
                    onClick={() => updateBeds(bed.key, 1)}
                    className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* Incoming Ambulances */}
        <section className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <Ambulance className="text-red-600" size={27} />
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Incoming Ambulance Notifications
              </h2>
              <p className="text-sm text-slate-500">
                Monitor incoming emergency patients.
              </p>
            </div>
          </div>

          <div className="space-y-5">

            {patients.map((patient) => (
              <div
                key={patient.id}
                className="border border-slate-200 rounded-xl p-5"
              >
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {patient.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Ambulance ID: {patient.ambulance}
                    </p>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-semibold h-fit ${
                    patient.status === 'Incoming'
                      ? 'bg-orange-100 text-orange-700'
                      : patient.status === 'Admitted'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {patient.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-4 text-sm text-slate-600">
                  <Clock size={17} className="text-orange-500" />
                  {patient.arrival}
                </div>

                {patient.status === 'Incoming' && (
                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => updatePatient(patient.id, 'Admitted')}
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      <CheckCircle size={17} />
                      Confirm Admission
                    </button>

                    <button
                      onClick={() => updatePatient(patient.id, 'Cancelled')}
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-semibold"
                    >
                      <XCircle size={17} />
                      Cancel
                    </button>
                  </div>
                )}

              </div>
            ))}

          </div>
        </section>

        <p className="text-center text-xs text-slate-400 mt-8">
          MediRoute AI | Hospital Emergency Management System
        </p>

      </main>
    </div>
  )
}

export default HospitalDashboard
