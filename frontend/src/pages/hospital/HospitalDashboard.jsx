import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Hospital, Bed, Ambulance, Users, MapPin, Clock, CheckCircle, XCircle, Activity,
  Menu, X, ClipboardList, LayoutDashboard, Bell, Plus, Minus, AlertCircle, LogOut,
} from "lucide-react";

const bedTypes = [
  { key: "general", label: "General", description: "Standard patient accommodation", icon: Users },
  { key: "icu", label: "ICU", description: "Critical care availability", icon: Activity },
  { key: "emergency", label: "Emergency", description: "Emergency treatment capacity", icon: Ambulance },
];

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "beds", label: "Bed Management", icon: Bed },
  { id: "incoming", label: "Incoming Cases", icon: Ambulance },
  { id: "profile", label: "Hospital Profile", icon: Hospital },
];

const statusStyles = {
  Incoming: "bg-amber-50 text-amber-700",
  Admitted: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-rose-50 text-rose-700",
};

const card = "scroll-mt-24 rounded-2xl border border-pale-sky-100 bg-white p-5 shadow-sm sm:p-6";

function HospitalDashboard() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [beds, setBeds] = useState({ general: 20, icu: 5, emergency: 8 });

  // Sample patient data - backend integration pending.
  const [patients, setPatients] = useState([
    { id: 1, name: "Emergency Patient 01", ambulance: "AMB-101", arrival: "Expected in 10 minutes", status: "Incoming", bedType: "general" },
    { id: 2, name: "Emergency Patient 02", ambulance: "AMB-102", arrival: "Expected in 5 minutes", status: "Incoming", bedType: "icu" },
  ]);

  const count = (status) => patients.filter((p) => p.status === status).length;
  const totalBeds = beds.general + beds.icu + beds.emergency;
  const incomingCount = count("Incoming");

  const stats = [
    { label: "Available Beds", value: totalBeds, icon: Bed },
    { label: "Incoming Ambulances", value: incomingCount, icon: Ambulance },
    { label: "Patients Admitted", value: count("Admitted"), icon: Users },
    { label: "Cancelled Arrivals", value: count("Cancelled"), icon: ClipboardList },
  ];

  const updateBeds = (type, change) =>
    setBeds((previous) => ({ ...previous, [type]: Math.max(0, previous[type] + change) }));

  const updatePatient = (patient, status) => {
    if (patient.status !== "Incoming") return;
    if (status === "Admitted") {
      if (beds[patient.bedType] <= 0) return;
      updateBeds(patient.bedType, -1);
    }
    setPatients((list) => list.map((p) => (p.id === patient.id ? { ...p, status } : p)));
  };

  const goTo = (id) => {
    setActiveSection(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex min-h-screen bg-pale-sky-50 text-pale-sky-900">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-pale-sky-950/60 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col bg-pale-sky-950 text-white transition-transform lg:sticky lg:top-0 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-pale-sky-600 p-2.5">
              <Hospital size={22} />
            </div>
            <div>
              <p className="font-bold">IntelliTraffic</p>
              <p className="text-xs text-pale-sky-300">Hospital Portal</p>
            </div>
          </div>
          <button onClick={() => setMenuOpen(false)} className="lg:hidden" aria-label="Close sidebar">
            <X size={21} />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => goTo(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                activeSection === id ? "bg-pale-sky-700 text-white" : "text-pale-sky-300 hover:bg-white/10"
              }`}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => navigate("/change-password")}
          className="mx-4 rounded-xl px-4 py-3 text-left text-sm text-pale-sky-300 hover:bg-white/10"
        >
          Change password
        </button>

        <button
          onClick={() => navigate("/login", { replace: true })}
          className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <div className="min-w-0 flex-1">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-pale-sky-100 bg-white px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="rounded-lg p-2 lg:hidden" aria-label="Open navigation">
              <Menu size={22} />
            </button>
            <div>
              <h2 className="font-bold sm:text-lg">Hospital Control Centre</h2>
              <p className="text-xs text-slate-500">Hospital Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              System Active
            </span>
            <button onClick={() => goTo("incoming")} className="relative rounded-xl border border-pale-sky-100 p-2.5" aria-label="View incoming cases">
              <Bell size={19} />
              {incomingCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {incomingCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-7">
          <section id="dashboard" className="scroll-mt-24">
            <h1 className="text-2xl font-bold sm:text-3xl">Welcome, Hospital Administrator</h1>
            <p className="mt-2 text-sm text-slate-500">
              Monitor capacity, manage emergency arrivals and coordinate admissions.
            </p>
          </section>

          {/* Profile */}
          <section id="profile" className={`${card} flex flex-wrap items-center justify-between gap-4`}>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-pale-sky-100 p-4 text-pale-sky-600">
                <Hospital size={30} />
              </div>
              <div>
                <h2 className="text-xl font-bold">Aster Medcity</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin size={15} /> Cheranalloor, Kochi
                </p>
                <p className="mt-1 text-xs text-slate-400">Hospital Emergency Management Unit</p>
              </div>
            </div>
            <span className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              <CheckCircle size={18} /> Hospital is active
            </span>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-pale-sky-100 bg-white p-5 shadow-sm">
                <Icon size={23} className="text-pale-sky-500" />
                <p className="mt-3 text-3xl font-bold">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </section>

          {/* Beds */}
          <section id="beds" className={card}>
            <h2 className="text-lg font-bold">Bed Availability Management</h2>
            <p className="mb-5 mt-1 text-sm text-slate-500">{totalBeds} beds available in total</p>

            <div className="grid gap-4 md:grid-cols-3">
              {bedTypes.map(({ key, label, description, icon: Icon }) => (
                <div key={key} className="rounded-2xl border border-pale-sky-100 p-5">
                  <div className="flex items-center justify-between">
                    <Icon size={23} className="text-pale-sky-600" />
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${beds[key] === 0 ? "bg-rose-50 text-rose-600" : "bg-emerald-50 text-emerald-700"}`}>
                      {beds[key] === 0 ? "FULL" : "AVAILABLE"}
                    </span>
                  </div>
                  <h3 className="mt-4 font-bold">{label} Beds</h3>
                  <p className="mt-1 text-xs text-slate-500">{description}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-3xl font-bold">{beds[key]}</p>
                    <div className="flex gap-2">
                      <button onClick={() => updateBeds(key, -1)} disabled={beds[key] === 0} className="soft-button" aria-label={`Decrease ${label} beds`}>
                        <Minus size={16} />
                      </button>
                      <button onClick={() => updateBeds(key, 1)} className="primary-button" aria-label={`Increase ${label} beds`}>
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-pale-sky-100">
                    <div className="h-full rounded-full bg-pale-sky-600 transition-all" style={{ width: `${Math.min(beds[key] * 4, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Incoming cases */}
          <section id="incoming" className={card}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Incoming Ambulance Cases</h2>
              <span className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                {incomingCount} Pending Cases
              </span>
            </div>

            {patients.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No ambulance cases.</p>}

            <div className="space-y-4">
              {patients.map((patient) => {
                const bedLabel = bedTypes.find((b) => b.key === patient.bedType).label;
                const noBeds = beds[patient.bedType] <= 0;

                return (
                  <article key={patient.id} className="rounded-2xl border border-pale-sky-100 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold">{patient.name}</h3>
                        <p className="mt-1 text-xs text-slate-500">Emergency arrival request</p>
                      </div>
                      <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[patient.status]}`}>
                        {patient.status}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 rounded-xl bg-pale-sky-50 p-4 text-sm sm:grid-cols-3">
                      <p className="flex items-center gap-2"><Clock size={17} /> {patient.arrival}</p>
                      <p className="flex items-center gap-2"><Bed size={17} /> {bedLabel} bed</p>
                      <p className="flex items-center gap-2"><Ambulance size={17} /> {patient.ambulance}</p>
                    </div>

                    {patient.status === "Incoming" && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button onClick={() => updatePatient(patient, "Admitted")} disabled={noBeds} className="primary-button text-sm">
                          <CheckCircle size={16} /> Confirm Admission
                        </button>
                        <button onClick={() => updatePatient(patient, "Cancelled")} className="soft-button text-sm !text-rose-600">
                          <XCircle size={16} /> Cancel Arrival
                        </button>
                      </div>
                    )}

                    {patient.status === "Incoming" && noBeds && (
                      <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-rose-600">
                        <AlertCircle size={14} /> Admission unavailable: no {bedLabel} beds remaining.
                      </p>
                    )}

                    {patient.status === "Admitted" && (
                      <p className="mt-4 text-sm font-semibold text-emerald-700">Admission confirmed.</p>
                    )}
                    {patient.status === "Cancelled" && (
                      <p className="mt-4 text-sm font-semibold text-rose-700">This arrival has been cancelled.</p>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <footer className="py-4 text-center text-xs text-slate-400">
            © 2026 IntelliTraffic AI · Sample data
          </footer>
        </main>
      </div>
    </div>
  );
}

export default HospitalDashboard;