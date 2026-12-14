
import { useState } from 'react'
import {
  Bell,
  Send,
  AlertTriangle,
  Clock,
  Users,
  Megaphone,
  CheckCircle,
  Trash2,
  Radio,
  ShieldAlert,
  FileText,
  Activity,
  Inbox,
} from 'lucide-react'

function BroadcastAlerts() {
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState('Medium')
  const [recipients, setRecipients] = useState('Everyone')

  const [sentAlerts, setSentAlerts] = useState([
    {
      id: 'ALT-001',
      title: 'Heavy Traffic on MG Road',
      message: 'Expect delays near MG Road. Please use alternative routes.',
      priority: 'High',
      recipients: 'Everyone',
      time: '10:30 AM',
    },
    {
      id: 'ALT-002',
      title: 'Road Block at Edappally',
      message: 'Road maintenance work is in progress. Avoid the affected road.',
      priority: 'Medium',
      recipients: 'Citizens',
      time: '09:45 AM',
    },
  ])

  const handleSendAlert = (e) => {
    e.preventDefault()

    if (!title.trim() || !message.trim()) {
      alert('Please enter both alert title and message.')
      return
    }

    const newAlert = {
      id: `ALT-${String(Date.now()).slice(-5)}`,
      title: title.trim(),
      message: message.trim(),
      priority,
      recipients,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }

    setSentAlerts((previous) => [newAlert, ...previous])

    setTitle('')
    setMessage('')
    setPriority('Medium')
    setRecipients('Everyone')

    alert('Traffic alert successfully broadcast! (Demo)')
  }

  const handleDelete = (id) => {
    setSentAlerts((previous) =>
      previous.filter((alert) => alert.id !== id)
    )
  }

  const getPriorityStyle = (level) => {
    switch (level) {
      case 'Emergency':
        return 'border-red-200 bg-red-50 text-red-700'
      case 'High':
        return 'border-orange-200 bg-orange-50 text-orange-700'
      case 'Medium':
        return 'border-amber-200 bg-amber-50 text-amber-700'
      default:
        return 'border-green-200 bg-green-50 text-green-700'
    }
  }

  const highPriorityCount = sentAlerts.filter(
    (alert) => alert.priority === 'High' || alert.priority === 'Emergency'
  ).length

  return (
    <div className="min-h-screen bg-pale-sky-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-pale-sky-600">
            <span>Traffic Authority</span>
            <span>/</span>
            <span>Communication Centre</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-pale-sky-950 sm:text-3xl">
                Broadcast Alerts
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Send important traffic updates and emergency announcements.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="text-xs font-semibold text-green-700">
                Communication Module Active
              </span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
                <Bell size={22} />
              </div>
              <span className="text-xs font-medium text-slate-400">
                All announcements
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">Total Alerts</p>
            <h2 className="mt-1 text-3xl font-bold text-pale-sky-950">
              {sentAlerts.length.toString().padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <AlertTriangle size={22} />
              </div>
              <span className="text-xs font-medium text-slate-400">
                High and emergency
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">Priority Alerts</p>
            <h2 className="mt-1 text-3xl font-bold text-pale-sky-950">
              {highPriorityCount.toString().padStart(2, '0')}
            </h2>
          </div>

          <div className="rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Users size={22} />
              </div>
              <span className="text-xs font-medium text-slate-400">
                Target audiences
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">Recipient Groups</p>
            <h2 className="mt-1 text-3xl font-bold text-pale-sky-950">04</h2>
          </div>

        </div>

        {/* Create Alert */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

          <div className="flex items-center gap-3 border-b border-pale-sky-100 px-6 py-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
              <Megaphone size={24} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-pale-sky-950">
                Create New Alert
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Compose and distribute a traffic announcement.
              </p>
            </div>
          </div>

          <form onSubmit={handleSendAlert} className="space-y-5 p-6">

            {/* Title */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FileText size={16} className="text-pale-sky-600" />
                Alert Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Heavy Traffic Near MG Road"
                className="w-full rounded-xl border border-pale-sky-200 bg-pale-sky-50/40 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                required
              />
            </div>

            {/* Priority and Recipients */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <ShieldAlert size={16} className="text-pale-sky-600" />
                  Alert Priority
                </label>

                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-xl border border-pale-sky-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Emergency">Emergency</option>
                </select>

                <div className="mt-2">
                  <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityStyle(priority)}`}>
                    {priority} Priority Selected
                  </span>
                </div>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Users size={16} className="text-pale-sky-600" />
                  Send Alert To
                </label>

                <select
                  value={recipients}
                  onChange={(e) => setRecipients(e.target.value)}
                  className="w-full rounded-xl border border-pale-sky-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                >
                  <option value="Everyone">Everyone</option>
                  <option value="Citizens">Citizens</option>
                  <option value="Ambulance Drivers">Ambulance Drivers</option>
                  <option value="Hospitals">Hospitals</option>
                </select>

                <p className="mt-2 text-xs text-slate-400">
                  Select the group that should receive this alert.
                </p>
              </div>

            </div>

            {/* Message */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <FileText size={16} className="text-pale-sky-600" />
                Alert Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="Enter detailed traffic information or emergency instructions..."
                className="w-full resize-y rounded-xl border border-pale-sky-200 bg-pale-sky-50/40 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100"
                required
              />

              <p className="mt-2 text-right text-xs text-slate-400">
                {message.length} characters
              </p>
            </div>

            {/* Submit */}
            <div className="flex flex-col-reverse justify-between gap-3 border-t border-pale-sky-100 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-400">
                Review the priority and recipient group before broadcasting.
              </p>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-pale-sky-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pale-sky-800"
              >
                <Send size={18} />
                Broadcast Alert
              </button>
            </div>

          </form>
        </div>

        {/* Broadcast History */}
        <div className="overflow-hidden rounded-2xl border border-pale-sky-200 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pale-sky-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-pale-sky-100 text-pale-sky-700">
                <Radio size={22} />
              </div>

              <div>
                <h2 className="text-lg font-bold text-pale-sky-950">
                  Broadcast History
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Previously created announcements
                </p>
              </div>
            </div>

            <span className="rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-3 py-2 text-xs font-semibold text-pale-sky-700">
              {sentAlerts.length} Alert(s)
            </span>
          </div>

          <div className="p-6">

            {sentAlerts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-pale-sky-300 bg-pale-sky-50/50 py-14 text-center">
                <Inbox size={38} className="mx-auto mb-3 text-pale-sky-400" />
                <h3 className="font-semibold text-pale-sky-950">
                  No Broadcast History
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  No alerts have been created yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">

                {sentAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-xl border border-pale-sky-200 bg-white p-5 transition hover:border-pale-sky-400 hover:shadow-sm"
                  >

                    <div className="flex flex-wrap items-start justify-between gap-4">

                      <div className="min-w-0 flex-1">

                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityStyle(alert.priority)}`}>
                            {alert.priority} Priority
                          </span>

                          <span className="rounded-full border border-pale-sky-200 bg-pale-sky-50 px-3 py-1 text-xs font-semibold text-pale-sky-700">
                            {alert.recipients}
                          </span>
                        </div>

                        <h3 className="break-words font-bold text-pale-sky-950">
                          {alert.title}
                        </h3>

                        <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                          {alert.message}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-pale-sky-100 pt-3 text-xs text-slate-400">

                          <span className="font-medium text-pale-sky-600">
                            {alert.id}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <Clock size={14} />
                            {alert.time}
                          </span>

                          <span className="flex items-center gap-1.5 text-green-600">
                            <CheckCircle size={14} />
                            Sent (Demo)
                          </span>

                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(alert.id)}
                        title="Delete alert from demo history"
                        aria-label={`Delete ${alert.title}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </div>
                ))}

              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-slate-400">
          <Activity size={14} />
          IntelliTraffic AI · Broadcast Alert Management · Demo data
        </div>

      </div>
    </div>
  )
}

export default BroadcastAlerts
