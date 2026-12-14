
import { useState } from 'react'
import { AlertTriangle, MapPin, Clock } from 'lucide-react'

function RoadIncidents() {
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      type: 'Road Accident',
      location: 'MG Road, Kochi',
      severity: 'High',
      status: 'Reported',
      time: '10:30 AM',
    },
    {
      id: 2,
      type: 'Road Block',
      location: 'Edappally Junction',
      severity: 'Medium',
      status: 'Under Review',
      time: '10:15 AM',
    },
    {
      id: 3,
      type: 'Vehicle Breakdown',
      location: 'Vyttila Junction',
      severity: 'Low',
      status: 'Resolved',
      time: '09:45 AM',
    },
  ])

  const updateStatus = (id, newStatus) => {
    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === id
          ? { ...incident, status: newStatus }
          : incident
      )
    )
  }

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-red-100 text-red-600 p-3 rounded-lg">
          <AlertTriangle size={24} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Road Incident Management
          </h2>
          <p className="text-sm text-slate-500">
            Monitor and manage reported road incidents
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {incidents.map((incident) => (
          <div
            key={incident.id}
            className="border border-slate-200 rounded-xl p-4"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-800">
                  {incident.type}
                </h3>

                <p className="text-sm text-slate-500 flex items-center gap-2 mt-2">
                  <MapPin size={15} />
                  {incident.location}
                </p>

                <p className="text-sm text-slate-500 flex items-center gap-2 mt-2">
                  <Clock size={15} />
                  {incident.time}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${
                  incident.severity === 'High'
                    ? 'bg-red-100 text-red-700'
                    : incident.severity === 'Medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-green-100 text-green-700'
                }`}>
                  {incident.severity} Severity
                </span>

                <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full w-fit">
                  {incident.status}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => updateStatus(incident.id, 'Under Review')}
                className="bg-blue-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-blue-700"
              >
                Review
              </button>

              <button
                onClick={() => updateStatus(incident.id, 'Resolved')}
                className="bg-green-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-green-700"
              >
                Mark Resolved
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default RoadIncidents
