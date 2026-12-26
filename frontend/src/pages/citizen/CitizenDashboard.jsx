import { useEffect, useState } from "react";
import TrafficMap from "../../components/TrafficMap";
import LocationPicker from "../../components/LocationPicker";
import { MapPin, Navigation, AlertTriangle, Clock, Car, Search, CheckCircle, Route } from "lucide-react";

const stats = [
  { label: "Traffic Status", value: "Moderate", note: "Sample traffic information", icon: Car, style: "bg-orange-100 text-orange-600" },
  { label: "Active Incidents", value: "08", note: "Sample reported incidents", icon: AlertTriangle, style: "bg-red-100 text-red-600" },
  { label: "Average Travel Time", value: "25 min", note: "Sample estimated journey time", icon: Clock, style: "bg-green-100 text-green-600" },
];

const roads = [
  { road: "MG Road", status: "Heavy Traffic", color: "bg-red-100 text-red-700" },
  { road: "Edappally Junction", status: "Moderate Traffic", color: "bg-orange-100 text-orange-700" },
  { road: "Vyttila Junction", status: "Heavy Traffic", color: "bg-red-100 text-red-700" },
  { road: "Kaloor Junction", status: "Free Flow", color: "bg-green-100 text-green-700" },
];

const card = "scroll-mt-24 rounded-2xl border border-pale-sky-100 bg-white p-5 shadow-sm sm:p-6";
const field = "w-full rounded-xl border border-pale-sky-200 p-3 outline-none focus:border-pale-sky-500 focus:ring-2 focus:ring-pale-sky-100";

function Heading({ icon: Icon, title, text }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-xl bg-pale-sky-100 p-3 text-pale-sky-600">
        <Icon size={23} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-pale-sky-900">{title}</h2>
        <p className="text-sm text-slate-500">{text}</p>
      </div>
    </div>
  );
}

function CitizenDashboard() {
  const [startLocation, setStartLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [routeResult, setRouteResult] = useState(false);

  const [reporting, setReporting] = useState(false);
  const [location, setLocation] = useState(null);
  const [incidentType, setIncidentType] = useState("Accident");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const startReport = () => {
    setSubmitted(false);
    setReporting(true);
  };

  // Opens the report form when "Report Incident" is clicked in the sidebar
  useEffect(() => {
    window.addEventListener("open-report", startReport);
    return () => window.removeEventListener("open-report", startReport);
  }, []);

  const closeReport = () => {
    setReporting(false);
    setLocation(null);
    setIncidentType("Accident");
    setDescription("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location) return;
    // Send { ...location, incidentType, description } to the backend here
    closeReport();
    setSubmitted(true);
  };

  const findRoute = (e) => {
    e.preventDefault();
    if (startLocation.trim() && destination.trim()) setRouteResult(true);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome */}
      <section className="rounded-2xl bg-pale-sky-900 p-6 text-white sm:p-8">
        <h1 className="text-2xl font-bold md:text-3xl">Welcome, Citizen!</h1>
        <p className="mt-2 text-pale-sky-200">
          Monitor traffic, plan your journey and report road incidents.
        </p>
        <button
          type="button"
          onClick={() => {
            startReport();
            document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
        >
          <AlertTriangle size={18} /> Report an accident
        </button>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, note, icon: Icon, style }) => (
          <div key={label} className={card}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-500">{label}</p>
              <div className={`rounded-xl p-3 ${style}`}>
                <Icon size={22} />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-pale-sky-900">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{note}</p>
          </div>
        ))}
      </section>

      {/* Journey planning */}
      <section id="journey" className={card}>
        <Heading icon={Navigation} title="Plan Your Journey" text="Enter your starting point and destination." />

        <form onSubmit={findRoute} className="grid gap-4 md:grid-cols-3">
          <input
            required
            placeholder="Enter starting location"
            value={startLocation}
            onChange={(e) => { setStartLocation(e.target.value); setRouteResult(false); }}
            className={field}
          />
          <input
            required
            placeholder="Enter destination"
            value={destination}
            onChange={(e) => { setDestination(e.target.value); setRouteResult(false); }}
            className={field}
          />
          <button type="submit" className="primary-button">
            <Search size={19} /> Find Route
          </button>
        </form>

        {routeResult && (
          <div className="mt-5 rounded-xl bg-pale-sky-50 p-5">
            <h3 className="flex items-center gap-2 font-bold text-pale-sky-700">
              <Route size={20} /> Route Recommendation
            </h3>
            <p className="mt-3 font-semibold">{startLocation} → {destination}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">Estimated Travel Time</p>
                <p className="mt-2 text-xl font-bold">25 minutes</p>
              </div>
              <div className="rounded-xl bg-white p-4">
                <p className="text-xs text-slate-500">Traffic Condition</p>
                <p className="mt-2 text-xl font-bold text-orange-600">Moderate Traffic</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">Sample result. Live route prediction is not connected yet.</p>
          </div>
        )}
      </section>

      {/* Traffic conditions */}
      <section id="traffic" className={card}>
        <Heading icon={MapPin} title="Traffic Conditions" text="Sample traffic information in Kochi." />
        <TrafficMap />
        <h3 className="mb-3 mt-6 font-semibold">Road Traffic Status</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {roads.map((item) => (
            <div key={item.road} className="flex items-center justify-between gap-3 rounded-xl border border-pale-sky-100 p-4">
              <span className="font-medium">{item.road}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Report incident */}
      <section id="report" className={card}>
        <Heading icon={AlertTriangle} title="Report a Road Incident" text="Your current location is added automatically." />

        {submitted && (
          <p className="mb-4 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
            <CheckCircle size={20} /> Demo report submitted successfully!
          </p>
        )}

        {!reporting ? (
          <button type="button" onClick={startReport} className="primary-button">
            <AlertTriangle size={18} /> Start a report
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <LocationPicker onChange={setLocation} />

            <select value={incidentType} onChange={(e) => setIncidentType(e.target.value)} className={field}>
              <option>Accident</option>
              <option>Road Block</option>
              <option>Vehicle Breakdown</option>
              <option>Traffic Congestion</option>
              <option>Other</option>
            </select>

            <textarea
              rows="4"
              placeholder="Describe the incident (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={field}
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={!location}
                className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {location ? "Send report" : "Waiting for location..."}
              </button>
              <button type="button" onClick={closeReport} className="soft-button">Cancel</button>
            </div>
          </form>
        )}

        <p className="mt-4 text-xs text-slate-400">
          Demonstration only. Reports are not yet sent to traffic authorities.
        </p>
      </section>
    </div>
  );
}

export default CitizenDashboard;