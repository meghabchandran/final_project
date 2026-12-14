
import { useState } from 'react'
import { Ambulance, MapPin, Clock, Navigation } from 'lucide-react'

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

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-100 text-red-600 p-3 rounded-lg">
          <Ambulance size={25} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Emergency Vehicle Tracking
          </h2>
          <p className="text-sm text-slate-500">
            Monitor active ambulance movements
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {emergencies.map((emergency) => (
          <div
            key={emergency.id}
            className="border border-slate-200 rounded-xl p-5"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800">
                  {emergency.ambulance}
                </h3>

                <p className="text-sm text-slate-600 flex items-center gap-2 mt-2">
                  <MapPin size={16} />
                  {emergency.location}
                </p>

                <p className="text-sm text-slate-600 flex items-center gap-2 mt-2">
                  <Navigation size={16} />
                  Destination: {emergency.destination}
                </p>

                <p className="text-sm text-slate-600 flex items-center gap-2 mt-2">
                  <Clock size={16} />
                  ETA: {emergency.eta}
                </p>
              </div>

              <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-full text-xs font-semibold h-fit w-fit">
                {emergency.status}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => updateStatus(emergency.id, 'On the Way')}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg text-xs hover:bg-blue-700"
              >
                On the Way
              </button>

              <button
                onClick={() => updateStatus(emergency.id, 'Patient Picked Up')}
                className="bg-orange-500 text-white px-3 py-2 rounded-lg text-xs hover:bg-orange-600"
              >
                Patient Picked Up
              </button>

              <button
                onClick={() => updateStatus(emergency.id, 'Completed')}
                className="bg-green-600 text-white px-3 py-2 rounded-lg text-xs hover:bg-green-700"
              >
                Completed
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default EmergencyTracking
