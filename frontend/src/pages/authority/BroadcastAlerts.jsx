
import { useState } from "react";
import {
  Bell,
  Send,
  AlertTriangle,
  Clock,
  Users,
  Megaphone,
  CheckCircle,
  Trash2,
} from "lucide-react";

function BroadcastAlerts() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [recipients, setRecipients] = useState("Everyone");
  const [sentAlerts, setSentAlerts] = useState([
    {
      id: "ALT-001",
      title: "Heavy Traffic on MG Road",
      message: "Expect delays near MG Road. Please use alternative routes.",
      priority: "High",
      recipients: "Everyone",
      time: "10:30 AM",
    },
    {
      id: "ALT-002",
      title: "Road Block at Edappally",
      message: "Road maintenance work is in progress. Avoid the affected road.",
      priority: "Medium",
      recipients: "Citizens",
      time: "09:45 AM",
    },
  ]);

  const handleSendAlert = (e) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      alert("Please enter both alert title and message.");
      return;
    }

    const newAlert = {
      id: `ALT-${String(Date.now()).slice(-5)}`,
      title,
      message,
      priority,
      recipients,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setSentAlerts((previous) => [newAlert, ...previous]);

    setTitle("");
    setMessage("");
    setPriority("Medium");
    setRecipients("Everyone");

    alert("Traffic alert successfully broadcast! (Demo)");
  };

  const handleDelete = (id) => {
    setSentAlerts((previous) =>
      previous.filter((alert) => alert.id !== id)
    );
  };

  const getPriorityStyle = (level) => {
    switch (level) {
      case "Emergency":
        return "bg-red-100 text-red-700";
      case "High":
        return "bg-orange-100 text-orange-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-green-100 text-green-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            Traffic Authority / Communication
          </p>

          <h1 className="text-3xl font-bold text-slate-800">
            Broadcast Alerts
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Send important traffic information and emergency alerts.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
            <Bell className="mb-3 text-blue-600" size={25} />
            <p className="text-sm text-slate-500">Total Alerts</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-800">
              {sentAlerts.length}
            </h2>
          </div>

          <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
            <AlertTriangle className="mb-3 text-orange-500" size={25} />
            <p className="text-sm text-slate-500">High Priority Alerts</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-800">
              {sentAlerts.filter((a) => a.priority === "High" || a.priority === "Emergency").length}
            </h2>
          </div>

          <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
            <Users className="mb-3 text-green-600" size={25} />
            <p className="text-sm text-slate-500">Available Recipient Groups</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-800">4</h2>
          </div>
        </div>

        {/* Create Alert Form */}
        <div className="mb-8 rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
              <Megaphone size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Create New Alert
              </h2>
              <p className="text-sm text-slate-500">
                Compose a traffic announcement.
              </p>
            </div>
          </div>

          <form onSubmit={handleSendAlert} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Alert Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Example: Heavy Traffic Near MG Road"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Alert Priority
                </label>

                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Send Alert To
                </label>

                <select
                  value={recipients}
                  onChange={(e) => setRecipients(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="Everyone">Everyone</option>
                  <option value="Citizens">Citizens</option>
                  <option value="Ambulance Drivers">Ambulance Drivers</option>
                  <option value="Hospitals">Hospitals</option>
                </select>
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Alert Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="4"
                placeholder="Enter detailed traffic information or emergency instructions..."
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
              >
                <Send size={18} />
                Broadcast Alert
              </button>
            </div>

          </form>
        </div>

        {/* Previous Alerts */}
        <div className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-slate-800">
            Broadcast History
          </h2>

          {sentAlerts.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <Bell size={35} className="mx-auto mb-3 text-slate-300" />
              No alerts have been broadcast yet.
            </div>
          ) : (
            <div className="space-y-4">
              {sentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">

                    <div className="flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(alert.priority)}`}>
                          {alert.priority} Priority
                        </span>

                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {alert.recipients}
                        </span>
                      </div>

                      <h3 className="font-bold text-slate-800">
                        {alert.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600">
                        {alert.message}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <span>{alert.id}</span>

                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {alert.time}
                        </span>

                        <span className="flex items-center gap-1 text-green-600">
                          <CheckCircle size={14} />
                          Sent (Demo)
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(alert.id)}
                      title="Delete alert from demo history"
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          IntelliTraffic AI · Broadcast Alert Management · Demo data
        </p>

      </div>
    </div>
  );
}

export default BroadcastAlerts;
