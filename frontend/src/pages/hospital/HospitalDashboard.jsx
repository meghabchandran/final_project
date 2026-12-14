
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
  Activity,
  Menu,
  X,
  ClipboardList,
} from 'lucide-react'

function HospitalDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [beds, setBeds] = useState({
    general: 20,
    icu: 5,
    emergency: 8,
  })

  // DEMO PATIENT DATA - backend connection pending
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Emergency Patient 01',
      ambulance: 'AMB-101',
      arrival: 'Expected in 10 minutes',
      status: 'Incoming',
      bedType: 'general',
    },
    {
      id: 2,
      name: 'Emergency Patient 02',
      ambulance: 'AMB-102',
      arrival: 'Expected in 5 minutes',
      status: 'Incoming',
      bedType: 'icu',
    },
  ])

  const bedLabels = {
    general: 'General',
    icu: 'ICU',
    emergency: 'Emergency',
  }

  const incomingCount = patients.filter(
    (patient) => patient.status === 'Incoming'
  ).length

  const admittedCount = patients.filter(
    (patient) => patient.status === 'Admitted'
  ).length

  const cancelledCount = patients.filter(
    (patient) => patient.status === 'Cancelled'
  ).length

  const totalBeds = beds.general + beds.icu + beds.emergency

  const updateBeds = (type, change) => {
    setBeds((previous) => ({
      ...previous,
      [type]: Math.max(0, previous[type] + change),
    }))
  }

  const updatePatient = (id, status) => {
    const patient = patients.find((item) => item.id === id)

    if (!patient || patient.status !== 'Incoming') {
      return
    }

    if (status === 'Admitted') {
      if (beds[patient.bedType] <= 0) {
        return
      }

      setBeds((previous) => ({
        ...previous,
        [patient.bedType]: previous[patient.bedType] - 1,
      }))
    }

    setPatients((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status }
          : item
      )
    )
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Incoming':
        return 'bg-orange-100 text-orange-700'
      case 'Admitted':
        return 'bg-green-100 text-green-700'
      case 'Cancelled':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  const bedTypes = [
    { key: 'general', label: 'General Beds', color: 'blue' },
    { key: 'icu', label: 'ICU Beds', color: 'purple' },
    { key: 'emergency', label: 'Emergency Beds', color: 'red' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white shadow-sm border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">

            <div className="bg-blue-700 text-white p-2 rounded-xl">
              <Hospital size={27} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-blue-800">
                MediRoute AI
              </h1>

              <p className="text-xs text-slate-500">
                Hospital Management Portal
              </p>
            </div>

          </div>

          <div className="hidden md:flex items-center gap-4">

            <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
              Hospital Admin
            </span>

            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              H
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
          <div className="md:hidden border-t bg-white p-4">
            <p className="text-sm font-semibold text-blue-700">
              Hospital Administrator
            </p>
          </div>
        )}

      </header>

      <main className="max-w-7xl mx-auto p-5 md:p-8">

        {/* WELCOME */}
        <section className="mb-8">

          <p className="text-sm font-semibold text-blue-700 mb-2">
            HOSPITAL CONTROL PANEL
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            Welcome, Hospital Administrator!
          </h2>

          <p className="text-slate-500 mt-2">
            Manage hospital resources and incoming emergency patients.
          </p>

        </section>

        {/* HOSPITAL PROFILE */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

          <div className="flex flex-wrap justify-between items-center gap-5">

            <div className="flex items-center gap-4">

              <div className="bg-blue-100 text-blue-700 p-4 rounded-xl">
                <Hospital size={32} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  Aster Medcity
                </h3>

                <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin size={15} />
                  Cheranalloor, Kochi
                </p>

                <p className="text-xs text-green-600 font-semibold mt-2 flex items-center gap-1">
                  <Activity size={14} />
                  Hospital Status: Active
                </p>
              </div>

            </div>

            <span className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold">
              <CheckCircle size={15} className="inline mr-2" />
              Operational
            </span>

          </div>

        </section>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

            <Bed className="text-blue-600" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Total Available Beds
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {totalBeds}
            </h3>

          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

            <Ambulance className="text-orange-500" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Incoming Ambulances
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {incomingCount}
            </h3>

          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

            <Users className="text-green-600" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Patients Admitted
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {admittedCount}
            </h3>

          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">

            <ClipboardList className="text-red-500" size={27} />

            <p className="text-sm text-slate-500 mt-4">
              Cancelled Arrivals
            </p>

            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              {cancelledCount}
            </h3>

          </div>

        </section>

        {/* BED MANAGEMENT */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7 mb-8">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-blue-50 text-blue-700 p-3 rounded-xl">
              <Bed size={25} />
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-bold text-slate-800">
                Bed Availability Management
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Update the number of available beds in your hospital.
              </p>
            </div>

          </div>

          <div className="space-y-5">

            {bedTypes.map((bed) => (

              <div
                key={bed.key}
                className="flex flex-wrap justify-between items-center gap-4 border border-slate-200 rounded-xl p-4"
              >

                <div>

                  <h3 className="font-semibold text-slate-800">
                    {bed.label}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    Available: {beds[bed.key]}
                  </p>

                  {beds[bed.key] === 0 && (
                    <p className="text-xs text-red-600 font-semibold mt-1">
                      No beds currently available
                    </p>
                  )}

                </div>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => updateBeds(bed.key, -1)}
                    disabled={beds[bed.key] === 0}
                    className="bg-red-50 hover:bg-red-100 disabled:opacity-40 disabled:cursor-not-allowed text-red-700 px-4 py-2 rounded-lg font-bold text-lg"
                  >
                    −
                  </button>

                  <span className="font-bold text-lg w-10 text-center text-slate-800">
                    {beds[bed.key]}
                  </span>

                  <button
                    onClick={() => updateBeds(bed.key, 1)}
                    className="bg-green-50 hover:bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold text-lg"
                  >
                    +
                  </button>

                </div>

              </div>

            ))}

          </div>

          <p className="text-xs text-slate-400 mt-5">
            Bed counts are sample values and can be adjusted for demonstration.
          </p>

        </section>

        {/* INCOMING AMBULANCES */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-red-50 text-red-600 p-3 rounded-xl">
              <Ambulance size={26} />
            </div>

            <div>
              <h2 className="text-lg md:text-xl font-bold text-slate-800">
                Incoming Ambulance Notifications
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Monitor incoming emergency patients and confirm admissions.
              </p>
            </div>

          </div>

          <div className="space-y-5">

            {patients.map((patient) => (

              <div
                key={patient.id}
                className="border border-slate-200 rounded-xl p-5 hover:border-blue-200 transition"
              >

                {/* PATIENT HEADER */}
                <div className="flex flex-wrap justify-between items-start gap-3">

                  <div>
                    <h3 className="font-bold text-slate-800">
                      {patient.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Ambulance ID: {patient.ambulance}
                    </p>
                  </div>

                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusStyle(patient.status)}`}>
                    {patient.status}
                  </span>

                </div>

                {/* PATIENT DETAILS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">

                  <div className="flex items-center gap-3">
                    <Ambulance className="text-red-500" size={20} />

                    <div>
                      <p className="text-xs text-slate-400">
                        Ambulance
                      </p>

                      <p className="text-sm font-semibold text-slate-700">
                        {patient.ambulance}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="text-orange-500" size={20} />

                    <div>
                      <p className="text-xs text-slate-400">
                        Expected Arrival
                      </p>

                      <p className="text-sm font-semibold text-slate-700">
                        {patient.arrival}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Bed className="text-blue-600" size={20} />

                    <div>
                      <p className="text-xs text-slate-400">
                        Required Bed
                      </p>

                      <p className="text-sm font-semibold text-slate-700">
                        {bedLabels[patient.bedType]}
                      </p>
                    </div>
                  </div>

                </div>

                {/* ACTION BUTTONS */}
                {patient.status === 'Incoming' && (

                  <div className="flex flex-wrap gap-3 mt-6">

                    <button
                      disabled={beds[patient.bedType] <= 0}
                      onClick={() =>
                        updatePatient(patient.id, 'Admitted')
                      }
                      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                    >
                      <CheckCircle size={17} />
                      Confirm Admission
                    </button>

                    <button
                      onClick={() =>
                        updatePatient(patient.id, 'Cancelled')
                      }
                      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold"
                    >
                      <XCircle size={17} />
                      Cancel Arrival
                    </button>

                  </div>

                )}

                {/* ADMITTED */}
                {patient.status === 'Admitted' && (

                  <div className="mt-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle size={19} />
                    Patient admission confirmed successfully.
                  </div>

                )}

                {/* CANCELLED */}
                {patient.status === 'Cancelled' && (

                  <div className="mt-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-center gap-2 text-sm font-semibold">
                    <XCircle size={19} />
                    Patient arrival has been cancelled.
                  </div>

                )}

              </div>

            ))}

            {/* EMPTY STATE */}
            {patients.length === 0 && (

              <div className="text-center py-12">

                <Ambulance
                  size={42}
                  className="mx-auto text-slate-300"
                />

                <h3 className="font-bold text-slate-700 mt-4">
                  No Incoming Ambulances
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  New ambulance notifications will appear here.
                </p>

              </div>

            )}

          </div>

        </section>

        {/* FOOTER */}
        <footer className="text-center text-xs text-slate-400 mt-8 pb-4">
          MediRoute AI | Hospital Emergency Management System

          <p className="mt-1">
            Frontend demonstration — sample data only.
          </p>
        </footer>

      </main>

    </div>
  )
}

export default HospitalDashboard
