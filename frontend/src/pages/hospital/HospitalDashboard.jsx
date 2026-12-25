
import { useState } from "react";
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
  LayoutDashboard,
  Bell,
  ShieldCheck,
  CalendarDays,
  Plus,
  Minus,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

function HospitalDashboard() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  const [beds, setBeds] = useState({
    general: 20,
    icu: 5,
    emergency: 8,
  });

  // Sample patient data - backend integration pending.
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Emergency Patient 01",
      ambulance: "AMB-101",
      arrival: "Expected in 10 minutes",
      status: "Incoming",
      bedType: "general",
    },
    {
      id: 2,
      name: "Emergency Patient 02",
      ambulance: "AMB-102",
      arrival: "Expected in 5 minutes",
      status: "Incoming",
      bedType: "icu",
    },
  ]);

  const bedLabels = {
    general: "General",
    icu: "ICU",
    emergency: "Emergency",
  };

  const incomingCount = patients.filter(
    (patient) => patient.status === "Incoming"
  ).length;

  const admittedCount = patients.filter(
    (patient) => patient.status === "Admitted"
  ).length;

  const cancelledCount = patients.filter(
    (patient) => patient.status === "Cancelled"
  ).length;

  const totalBeds = beds.general + beds.icu + beds.emergency;

  const navigation = [
    { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
    { label: "Bed Management", icon: Bed, id: "beds" },
    { label: "Incoming Cases", icon: Ambulance, id: "incoming" },
    { label: "Hospital Profile", icon: Hospital, id: "profile" },
  ];

  const bedTypes = [
    {
      key: "general",
      label: "General Beds",
      description: "Standard patient accommodation",
      icon: Users,
      color: "blue",
    },
    {
      key: "icu",
      label: "ICU Beds",
      description: "Critical care availability",
      icon: Activity,
      color: "violet",
    },
    {
      key: "emergency",
      label: "Emergency Beds",
      description: "Emergency treatment capacity",
      icon: Ambulance,
      color: "rose",
    },
  ];

  const statCards = [
    {
      label: "Available Beds",
      value: totalBeds,
      detail: "Across all bed categories",
      icon: Bed,
      color: "blue",
    },
    {
      label: "Incoming Ambulances",
      value: incomingCount,
      detail: "Awaiting hospital response",
      icon: Ambulance,
      color: "amber",
    },
    {
      label: "Patients Admitted",
      value: admittedCount,
      detail: "Confirmed admissions",
      icon: Users,
      color: "emerald",
    },
    {
      label: "Cancelled Arrivals",
      value: cancelledCount,
      detail: "Cancelled notifications",
      icon: ClipboardList,
      color: "rose",
    },
  ];

  const colorStyles = {
    blue: {
      icon: "bg-blue-50 text-blue-700",
      bar: "bg-blue-600",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700",
      bar: "bg-amber-500",
    },
    emerald: {
      icon: "bg-emerald-50 text-emerald-700",
      bar: "bg-emerald-600",
    },
    rose: {
      icon: "bg-rose-50 text-rose-700",
      bar: "bg-rose-600",
    },
    violet: {
      icon: "bg-violet-50 text-violet-700",
      bar: "bg-violet-600",
    },
  };

  const updateBeds = (type, change) => {
    setBeds((previous) => ({
      ...previous,
      [type]: Math.max(0, previous[type] + change),
    }));
  };

  const updatePatient = (id, status) => {
    const patient = patients.find((item) => item.id === id);

    if (!patient || patient.status !== "Incoming") return;

    if (status === "Admitted") {
      if (beds[patient.bedType] <= 0) return;

      setBeds((previous) => ({
        ...previous,
        [patient.bedType]: previous[patient.bedType] - 1,
      }));
    }

    setPatients((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  // SIDEBAR NAVIGATION
  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);

    requestAnimationFrame(() => {
      const target = document.getElementById(id);

      if (!target) {
        console.warn(`Navigation section not found: ${id}`);
        return;
      }

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Incoming":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Admitted":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-50 text-slate-600 border-slate-200";
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#f4f7fb] text-slate-800">

      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen w-72 shrink-0
          flex-col border-r border-slate-200 bg-white
          transition-transform duration-300
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          lg:sticky lg:top-0 lg:bottom-auto lg:left-auto
          lg:h-screen lg:translate-x-0
        `}
      >
        {/* BRAND */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#064b91] text-white shadow-sm">
              <Hospital size={24} />
            </div>

            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-[#12365b]">
                MediRoute AI
              </h1>
              <p className="text-[11px] font-medium tracking-wide text-slate-400">
                HOSPITAL MANAGEMENT
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="px-5 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#eaf3ff] text-[#0756a0]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#0756a0]"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* SIDEBAR BOTTOM */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-blue-100 bg-[#f0f6ff] p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-blue-700 shadow-sm">
              <ShieldCheck size={19} />
            </div>

            <p className="text-sm font-bold text-[#12365b]">
              Hospital Portal
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Manage emergency arrivals and hospital resources from one place.
            </p>
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-medium text-slate-400">
              MediRoute AI
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Emergency Response Management
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="min-h-screen min-w-0 flex-1">

        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-xs font-medium text-slate-400">
                Hospital Operations / Dashboard
              </p>
              <h2 className="mt-0.5 text-base font-bold text-[#12365b] sm:text-lg">
                Hospital Control Centre
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-700">
                System Active
              </span>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("incoming")}
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
              aria-label="View incoming notifications"
            >
              <Bell size={19} />

              {incomingCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                  {incomingCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3 sm:pl-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8f1fc] text-sm font-bold text-[#0756a0]">
                H
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-bold text-slate-700">
                  Hospital Admin
                </p>
                <p className="text-[11px] text-slate-400">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1500px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">

          {/* DASHBOARD TOP / WELCOME */}
          <section
            id="dashboard"
            className="mb-8 scroll-mt-24 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
                <Activity size={14} className="text-blue-700" />
                <span className="text-[10px] font-bold tracking-[0.13em] text-blue-800">
                  HOSPITAL OPERATIONS
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#12365b] sm:text-3xl">
                Welcome, Hospital Administrator
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Monitor hospital capacity, manage emergency arrivals and
                coordinate patient admissions efficiently.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm md:self-auto">
              <CalendarDays size={17} className="text-blue-700" />
              <span className="text-xs font-semibold text-slate-600">
                Operations Overview
              </span>
            </div>
          </section>

          {/* HOSPITAL PROFILE */}
          <section
            id="profile"
            className="mb-8 scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="h-1.5 bg-[#0756a0]" />

            <div className="flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf3ff] text-[#0756a0]">
                  <Hospital size={32} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-extrabold text-[#12365b]">
                      Aster Medcity
                    </h2>

                    <span className="rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                      ACTIVE
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin size={15} />
                    Cheranalloor, Kochi
                  </p>

                  <p className="mt-2 text-xs font-medium text-slate-400">
                    Hospital Emergency Management Unit
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-emerald-600">
                  <CheckCircle size={19} />
                </div>

                <div>
                  <p className="text-xs font-bold text-emerald-800">
                    Operational Status
                  </p>
                  <p className="mt-0.5 text-[11px] text-emerald-600">
                    Hospital is active
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="mb-9">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#12365b]">
                  Operational Overview
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Current hospital resource and admission summary
                </p>
              </div>

              <span className="hidden text-xs font-medium text-slate-400 sm:block">
                Current dashboard data
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((stat) => {
                const Icon = stat.icon;
                const style = colorStyles[stat.color];

                return (
                  <div
                    key={stat.label}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          {stat.label}
                        </p>

                        <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#12365b]">
                          {stat.value}
                        </h3>
                      </div>

                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.icon}`}
                      >
                        <Icon size={22} />
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
                      <ArrowUpRight size={14} className="text-slate-400" />
                      <p className="text-[11px] font-medium text-slate-400">
                        {stat.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* BED MANAGEMENT */}
          <section
            id="beds"
            className="mb-9 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Bed size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#12365b]">
                    Bed Availability Management
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Manage available beds across hospital departments.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50 px-4 py-2.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Total Available
                </p>
                <p className="mt-0.5 text-xl font-extrabold text-[#0756a0]">
                  {totalBeds}{" "}
                  <span className="text-xs font-semibold">Beds</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {bedTypes.map((bed) => {
                const Icon = bed.icon;
                const style = colorStyles[bed.color];
                const count = beds[bed.key];

                return (
                  <div
                    key={bed.key}
                    className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.icon}`}
                      >
                        <Icon size={22} />
                      </div>

                      {count === 0 ? (
                        <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-bold text-rose-600">
                          FULL
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                          AVAILABLE
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#12365b]">
                      {bed.label}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {bed.description}
                    </p>

                    <div className="mt-5 flex items-end justify-between">
                      <div>
                        <p className="text-3xl font-extrabold text-[#12365b]">
                          {count}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-slate-400">
                          Available beds
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateBeds(bed.key, -1)}
                          disabled={count === 0}
                          aria-label={`Decrease ${bed.label}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => updateBeds(bed.key, 1)}
                          aria-label={`Increase ${bed.label}`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0756a0] text-white transition hover:bg-[#06447f]"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all ${style.bar}`}
                        style={{
                          width: `${Math.min((count / 25) * 100, 100)}%`,
                        }}
                      />
                    </div>

                    {count === 0 && (
                      <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-rose-600">
                        <AlertCircle size={13} />
                        No beds currently available
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-[11px] text-slate-400">
              Demonstration mode: bed availability is currently managed using
              sample frontend data.
            </p>
          </section>

          {/* INCOMING AMBULANCE CASES */}
          <section
            id="incoming"
            className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Ambulance size={23} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#12365b]">
                    Incoming Ambulance Cases
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    Review emergency arrivals and manage admission requests.
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
                {incomingCount} Pending Cases
              </span>
            </div>

            {patients.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                  <Ambulance size={27} />
                </div>

                <h3 className="mt-4 font-bold text-slate-700">
                  No Ambulance Cases
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  New ambulance notifications will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {patients.map((patient) => (
                  <div
                    key={patient.id}
                    className="rounded-2xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                          <Ambulance size={22} />
                        </div>

                        <div>
                          <h3 className="font-bold text-[#12365b]">
                            {patient.name}
                          </h3>

                          <p className="mt-1 text-xs text-slate-400">
                            Emergency arrival request
                          </p>

                          <p className="mt-2 text-xs font-semibold text-slate-600">
                            {patient.ambulance}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`w-fit rounded-full border px-3 py-1.5 text-[11px] font-bold ${getStatusStyle(
                          patient.status
                        )}`}
                      >
                        {patient.status}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-3">
                      <div className="flex items-center gap-3">
                        <Clock
                          size={18}
                          className="shrink-0 text-amber-600"
                        />

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            Expected Arrival
                          </p>

                          <p className="mt-1 text-xs font-bold text-slate-700">
                            {patient.arrival}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Bed
                          size={18}
                          className="shrink-0 text-blue-600"
                        />

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            Required Bed
                          </p>

                          <p className="mt-1 text-xs font-bold text-slate-700">
                            {bedLabels[patient.bedType]}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Ambulance
                          size={18}
                          className="shrink-0 text-rose-600"
                        />

                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                            Ambulance ID
                          </p>

                          <p className="mt-1 text-xs font-bold text-slate-700">
                            {patient.ambulance}
                          </p>
                        </div>
                      </div>
                    </div>

                    {patient.status === "Incoming" && (
                      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          disabled={beds[patient.bedType] <= 0}
                          onClick={() =>
                            updatePatient(patient.id, "Admitted")
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                        >
                          <CheckCircle size={16} />
                          Confirm Admission
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            updatePatient(patient.id, "Cancelled")
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3 text-xs font-bold text-rose-600 transition hover:bg-rose-50"
                        >
                          <XCircle size={16} />
                          Cancel Arrival
                        </button>
                      </div>
                    )}

                    {patient.status === "Incoming" &&
                      beds[patient.bedType] <= 0 && (
                        <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-rose-600">
                          <AlertCircle size={14} />
                          Admission unavailable: no{" "}
                          {bedLabels[patient.bedType]} beds remaining.
                        </p>
                      )}

                    {patient.status === "Admitted" && (
                      <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                        <CheckCircle
                          size={20}
                          className="shrink-0 text-emerald-600"
                        />

                        <div>
                          <p className="text-xs font-bold text-emerald-800">
                            Admission Confirmed
                          </p>

                          <p className="mt-1 text-[11px] text-emerald-700">
                            Patient admission has been successfully confirmed.
                          </p>
                        </div>
                      </div>
                    )}

                    {patient.status === "Cancelled" && (
                      <div className="mt-5 flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4">
                        <XCircle
                          size={20}
                          className="shrink-0 text-rose-600"
                        />

                        <div>
                          <p className="text-xs font-bold text-rose-800">
                            Arrival Cancelled
                          </p>

                          <p className="mt-1 text-[11px] text-rose-700">
                            This ambulance arrival has been cancelled.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* FOOTER */}
          <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-slate-200 py-6 text-[11px] text-slate-400 sm:flex-row sm:items-center">
            <p>
              © 2026 MediRoute AI. Hospital Emergency Management System.
            </p>

            <p className="flex items-center gap-1">
              <ShieldCheck size={13} />
              Frontend demonstration — sample data only
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default HospitalDashboard;
