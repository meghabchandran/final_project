
import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  MapPin,
  Clock,
  Search,
  Eye,
  X,
  Filter,
  CheckCircle,
  ClipboardList,
  Activity,
  ShieldAlert,
  FileText,
} from 'lucide-react'

function RoadIncidents() {
  const [incidents, setIncidents] = useState([
    {
      id: 1,
      type: 'Road Accident',
      location: 'MG Road, Kochi',
      severity: 'High',
      status: 'Reported',
      time: '10:30 AM',
      description: 'Vehicle collision reported near the main junction.',
    },
    {
      id: 2,
      type: 'Road Block',
      location: 'Edappally Junction',
      severity: 'Medium',
      status: 'Under Review',
      time: '10:15 AM',
      description: 'Road maintenance work is blocking one lane.',
    },
    {
      id: 3,
      type: 'Vehicle Breakdown',
      location: 'Vyttila Junction',
      severity: 'Low',
      status: 'Resolved',
      time: '09:45 AM',
      description: 'A broken-down vehicle was reported near the junction.',
    },
  ])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [selectedIncident, setSelectedIncident] = useState(null)

  const updateStatus = (id, newStatus) => {
    setIncidents((previous) =>
      previous.map((incident) =>
        incident.id === id
          ? { ...incident, status: newStatus }
          : incident
      )
    )

    setSelectedIncident((previous) =>
      previous?.id === id
        ? { ...previous, status: newStatus }
        : previous
    )
  }

  const filteredIncidents = useMemo(() => {
    return incidents.filter((incident) => {
      const searchText = search.toLowerCase()

      const matchesSearch =
        incident.type.toLowerCase().includes(searchText) ||
        incident.location.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' || incident.status === statusFilter

      const matchesSeverity =
        severityFilter === 'All' || incident.severity === severityFilter

      return matchesSearch && matchesStatus && matchesSeverity
    })
  }, [incidents, search, statusFilter, severityFilter])

  const statusColor = (status) => {
    switch (status) {
      case 'Reported':
        return 'bg-red-50 text-red-700 border-red-200'
      case 'Under Review':
        return 'bg-pale-sky-100 text-pale-sky-800 border-pale-sky-200'
      case 'Resolved':
        return 'bg-green-50 text-green-700 border-green-200'
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200'
    }
  }

  const severityColor = (severity) => {
    switch (severity) {
      case 'High':
        return 'bg-red-50 text-red-700 border-red-200'
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'Low':
        return 'bg-green-50 text-green-700 border-green-200'
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200'
    }
  }

  const totalIncidents = incidents.length
  const reportedCount = incidents.filter(
    (incident) => incident.status === 'Reported'
  ).length
  const reviewCount = incidents.filter(
    (incident) => incident.status === 'Under Review'
  ).length
  const resolvedCount = incidents.filter(
    (incident) => incident.status === 'Resolved'
  ).length

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('All')
    setSeverityFilter('All')
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-pale-sky-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertTriangle size={24} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              Road Incident Management
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor, review and manage reported road incidents
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-pale-sky-200 bg-pale-sky-50 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          <span className="text-xs font-semibold text-pale-sky-800">
            Incident Monitoring
          </span>
        </div>
      </div>

      <div className="p-6">

        {/* Summary Cards */}
        <div className="mb-7 grid grid-cols-2 gap-3 xl:grid-cols-4">

          <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">
                Total Incidents
              </p>
              <ClipboardList size={19} className="text-pale-sky-600" />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-pale-sky-950">
              {totalIncidents.toString().padStart(2, '0')}
            </h3>
            <p className="mt-1 text-xs text-slate-400">All reported cases</p>
          </div>

          <div className="rounded-xl border border-red-100 bg-red-50/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-red-600">Reported</p>
              <AlertTriangle size={19} className="text-red-500" />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-red-700">
              {reportedCount.toString().padStart(2, '0')}
            </h3>
            <p className="mt-1 text-xs text-red-400">Awaiting review</p>
          </div>

          <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-pale-sky-700">
                Under Review
              </p>
              <Activity size={19} className="text-pale-sky-600" />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-pale-sky-800">
              {reviewCount.toString().padStart(2, '0')}
            </h3>
            <p className="mt-1 text-xs text-pale-sky-500">Being investigated</p>
          </div>

          <div className="rounded-xl border border-green-100 bg-green-50/70 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-green-700">Resolved</p>
              <CheckCircle size={19} className="text-green-600" />
            </div>
            <h3 className="mt-3 text-3xl font-bold text-green-700">
              {resolvedCount.toString().padStart(2, '0')}
            </h3>
            <p className="mt-1 text-xs text-green-500">Successfully completed</p>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="mb-7 rounded-2xl border border-pale-sky-200 bg-pale-sky-50/60 p-5">

          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-pale-sky-700 shadow-sm">
              <Filter size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-pale-sky-950">
                Search and Filter
              </h3>
              <p className="text-xs text-slate-500">
                Find incidents using location, status or severity.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search location or incident..."
                className="w-full rounded-xl border border-pale-sky-200 bg-white py-3 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-pale-sky-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
            >
              <option value="All">All Statuses</option>
              <option value="Reported">Reported</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full rounded-xl border border-pale-sky-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
            >
              <option value="All">All Severities</option>
              <option value="High">High Severity</option>
              <option value="Medium">Medium Severity</option>
              <option value="Low">Low Severity</option>
            </select>

          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Showing {filteredIncidents.length} of {totalIncidents} incidents
            </span>

            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-pale-sky-700 transition hover:text-pale-sky-950"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Incident List Heading */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-pale-sky-950">
              Incident Records
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Review reported road events and update their status.
            </p>
          </div>

          <span className="rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-3 py-2 text-xs font-semibold text-pale-sky-700">
            {filteredIncidents.length} Result(s)
          </span>
        </div>

        {/* Incident Cards */}
        <div className="space-y-4">

          {filteredIncidents.length > 0 ? (
            filteredIncidents.map((incident) => (
              <div
                key={incident.id}
                className="rounded-xl border border-pale-sky-200 bg-white p-5 transition hover:border-pale-sky-400 hover:shadow-md"
              >

                <div className="flex flex-col justify-between gap-4 sm:flex-row">

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-pale-sky-950">
                        {incident.type}
                      </h3>
                      <span className="text-xs text-slate-400">
                        #{String(incident.id).padStart(3, '0')}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                      <p className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin size={15} className="shrink-0 text-pale-sky-600" />
                        {incident.location}
                      </p>

                      <p className="flex items-center gap-2 text-sm text-slate-500">
                        <Clock size={15} className="shrink-0 text-pale-sky-600" />
                        {incident.time}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-start gap-2 sm:flex-col sm:items-end">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${severityColor(incident.severity)}`}>
                      {incident.severity} Severity
                    </span>

                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusColor(incident.status)}`}>
                      {incident.status}
                    </span>
                  </div>

                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-pale-sky-100 pt-4">

                  <button
                    type="button"
                    onClick={() => setSelectedIncident(incident)}
                    className="flex items-center gap-2 rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-3 py-2 text-xs font-semibold text-pale-sky-800 transition hover:bg-pale-sky-100"
                  >
                    <Eye size={15} />
                    View Details
                  </button>

                  {incident.status === 'Reported' && (
                    <button
                      type="button"
                      onClick={() => updateStatus(incident.id, 'Under Review')}
                      className="rounded-lg bg-pale-sky-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-pale-sky-800"
                    >
                      Start Review
                    </button>
                  )}

                  {incident.status !== 'Resolved' && (
                    <button
                      type="button"
                      onClick={() => updateStatus(incident.id, 'Resolved')}
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
                    >
                      Mark Resolved
                    </button>
                  )}

                  {incident.status === 'Resolved' && (
                    <span className="flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-green-700">
                      <CheckCircle size={15} />
                      Incident Resolved
                    </span>
                  )}

                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-pale-sky-300 bg-pale-sky-50/50 px-5 py-12 text-center">
              <ClipboardList size={38} className="mx-auto mb-3 text-pale-sky-400" />

              <h3 className="font-bold text-pale-sky-950">
                No Incidents Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filter options.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-semibold text-pale-sky-700 hover:text-pale-sky-950"
              >
                Clear all filters
              </button>
            </div>
          )}

        </div>

        <p className="mt-6 border-t border-pale-sky-100 pt-4 text-xs text-slate-400">
          IntelliTraffic AI · Road Incident Management · Sample demonstration data
        </p>
      </div>

      {/* Incident Details Modal */}
      {selectedIncident && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-pale-sky-950/60 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedIncident(null)
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="incident-modal-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-pale-sky-200 bg-white shadow-2xl"
          >

            <div className="flex items-center justify-between border-b border-pale-sky-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <ShieldAlert size={21} />
                </div>

                <div>
                  <h3
                    id="incident-modal-title"
                    className="font-bold text-pale-sky-950"
                  >
                    Incident Details
                  </h3>
                  <p className="text-xs text-slate-500">
                    Case #{String(selectedIncident.id).padStart(3, '0')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIncident(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                aria-label="Close incident details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-6">

              <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Incident Type
                </p>
                <p className="mt-2 text-lg font-bold text-pale-sky-950">
                  {selectedIncident.type}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-pale-sky-950">
                    <MapPin size={15} className="text-pale-sky-600" />
                    {selectedIncident.location}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">Time Reported</p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-pale-sky-950">
                    <Clock size={15} className="text-pale-sky-600" />
                    {selectedIncident.time}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <FileText size={15} />
                  Description
                </p>
                <p className="rounded-xl border border-pale-sky-200 bg-white p-4 text-sm leading-6 text-slate-600">
                  {selectedIncident.description}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Incident Classification
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className={`rounded-full border px-3 py-2 text-xs font-semibold ${severityColor(selectedIncident.severity)}`}>
                    {selectedIncident.severity} Severity
                  </span>

                  <span className={`rounded-full border px-3 py-2 text-xs font-semibold ${statusColor(selectedIncident.status)}`}>
                    {selectedIncident.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-pale-sky-100 pt-5">

                {selectedIncident.status === 'Reported' && (
                  <button
                    type="button"
                    onClick={() => updateStatus(selectedIncident.id, 'Under Review')}
                    className="rounded-lg bg-pale-sky-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-pale-sky-800"
                  >
                    Start Review
                  </button>
                )}

                {selectedIncident.status !== 'Resolved' && (
                  <button
                    type="button"
                    onClick={() => updateStatus(selectedIncident.id, 'Resolved')}
                    className="rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    Mark Resolved
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedIncident(null)}
                  className="rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-4 py-2.5 text-sm font-semibold text-pale-sky-800 transition hover:bg-pale-sky-100"
                >
                  Close
                </button>

              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}

export default RoadIncidents
