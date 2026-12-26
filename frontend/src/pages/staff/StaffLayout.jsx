
import { useMemo, useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Inbox,
  History,
  Bell,
  User,
  LogOut,
  Menu,
  X,
  MapPin,
  Clock,
  Users,
  AlertTriangle,
  Send,
  CheckCircle,
  ArrowLeft,
  Search,
} from "lucide-react";

// --------------------------------------------------
// DEMO TRAFFIC UPDATES
// --------------------------------------------------

const initialUpdates = [
  {
    id: "UPD-101",
    title: "Heavy Traffic on MG Road",
    message:
      "Heavy traffic has been reported on MG Road due to increased vehicle movement. Citizens are advised to use alternative routes.",
    location: "MG Road, Kochi",
    priority: "High",
    time: "Today, 9:30 AM",
    status: "Pending",
  },
  {
    id: "UPD-102",
    title: "Road Block Near Edappally",
    message:
      "A temporary road blockage has been reported near Edappally Junction due to road maintenance work.",
    location: "Edappally Junction, Kochi",
    priority: "Medium",
    time: "Today, 10:15 AM",
    status: "Pending",
  },
  {
    id: "UPD-103",
    title: "Accident Alert at Vyttila",
    message:
      "An accident has been reported near Vyttila Junction. Emergency services are responding. Please avoid the affected area.",
    location: "Vyttila Junction, Kochi",
    priority: "High",
    time: "Today, 11:00 AM",
    status: "Distributed",
    recipients: ["USR-001"],
  },
];

// --------------------------------------------------
// DEMO RECIPIENTS
// --------------------------------------------------

const demoRecipients = [
  { id: "USR-001", name: "Arun Kumar", role: "Citizen", location: "Kochi" },
  { id: "USR-002", name: "Anjali Menon", role: "Citizen", location: "Edappally" },
  { id: "USR-003", name: "Rahul Das", role: "Ambulance Driver", location: "Vyttila" },
  { id: "USR-004", name: "Sneha Thomas", role: "Citizen", location: "Kakkanad" },
  { id: "USR-005", name: "Aster Medcity", role: "Hospital", location: "Cheranalloor" },
];

// --------------------------------------------------
// SIDEBAR MENU
// --------------------------------------------------

const menuItems = [
  { name: "Dashboard", path: "/staff/dashboard", icon: LayoutDashboard },
  { name: "Received Updates", path: "/staff/updates", icon: Inbox },
  { name: "Distribution History", path: "/staff/history", icon: History },
  { name: "Notifications", path: "/staff/notifications", icon: Bell },
  { name: "Profile", path: "/staff/profile", icon: User },
];

// --------------------------------------------------
// STAFF LAYOUT
// --------------------------------------------------

function StaffLayout() {
  const [updates, setUpdates] = useState(initialUpdates);

  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [selectedRecipients, setSelectedRecipients] = useState([]);

  const [showRecipients, setShowRecipients] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const [recipientSearch, setRecipientSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // --------------------------------------------------
  // ACTIVE PAGE
  // --------------------------------------------------

  const activePage =
    menuItems.find((item) => item.path === location.pathname)?.name ||
    "Dashboard";

  // --------------------------------------------------
  // UPDATE COUNTS
  // --------------------------------------------------

  const pendingCount = updates.filter(
    (item) => item.status === "Pending"
  ).length;

  const distributedCount = updates.filter(
    (item) => item.status === "Distributed"
  ).length;

  // --------------------------------------------------
  // SEARCH RECEIVED UPDATES
  // --------------------------------------------------

  const filteredUpdates = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return updates.filter((update) =>
      `${update.id} ${update.title} ${update.location} ${update.message} ${update.priority} ${update.status}`
        .toLowerCase()
        .includes(search)
    );
  }, [updates, searchTerm]);

  // --------------------------------------------------
  // SEARCH RECIPIENTS
  // --------------------------------------------------

  const filteredRecipients = useMemo(() => {
    const search = recipientSearch.toLowerCase().trim();

    return demoRecipients.filter((recipient) =>
      `${recipient.name} ${recipient.role} ${recipient.location}`
        .toLowerCase()
        .includes(search)
    );
  }, [recipientSearch]);

  const allFilteredSelected =
    filteredRecipients.length > 0 &&
    filteredRecipients.every((recipient) =>
      selectedRecipients.includes(recipient.id)
    );

  // --------------------------------------------------
  // PRIORITY AND STATUS STYLES
  // --------------------------------------------------

  const getPriorityStyle = (priority) => {
    if (priority === "High") return "bg-red-100 text-red-700";
    if (priority === "Medium") return "bg-amber-100 text-amber-700";
    return "bg-green-100 text-green-700";
  };

  const getStatusStyle = (status) => {
    return status === "Pending"
      ? "bg-orange-100 text-orange-700"
      : "bg-green-100 text-green-700";
  };

  // --------------------------------------------------
  // CLOSE MODALS
  // --------------------------------------------------

  const closeModals = () => {
    setSelectedUpdate(null);
    setSelectedRecipients([]);
    setShowRecipients(false);
    setShowReview(false);
    setRecipientSearch("");
  };

  // --------------------------------------------------
  // NAVIGATION
  // --------------------------------------------------

  const handlePageChange = (path) => {
    closeModals();
    setSidebarOpen(false);
    navigate(path);
  };

  // --------------------------------------------------
  // START DISTRIBUTION
  // --------------------------------------------------

  const markAsDistributed = (id) => {
    const update = updates.find((item) => item.id === id);

    if (!update || update.status === "Distributed") return;

    setSelectedUpdate(update);
    setSelectedRecipients([]);
    setRecipientSearch("");
    setShowRecipients(true);
  };

  // --------------------------------------------------
  // SELECT / DESELECT RECIPIENT
  // --------------------------------------------------

  const toggleRecipient = (id) => {
    setSelectedRecipients((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // --------------------------------------------------
  // SELECT ALL RECIPIENTS
  // --------------------------------------------------

  const toggleAllRecipients = () => {
    const filteredIds = filteredRecipients.map((item) => item.id);

    if (allFilteredSelected) {
      setSelectedRecipients((previous) =>
        previous.filter((id) => !filteredIds.includes(id))
      );
    } else {
      setSelectedRecipients((previous) => [
        ...new Set([...previous, ...filteredIds]),
      ]);
    }
  };

  // --------------------------------------------------
  // CONFIRM DISTRIBUTION
  // --------------------------------------------------

  const confirmDistribution = () => {
    if (!selectedUpdate || selectedRecipients.length === 0) return;

    const distributedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    setUpdates((previous) =>
      previous.map((update) =>
        update.id === selectedUpdate.id
          ? {
              ...update,
              status: "Distributed",
              recipients: [...selectedRecipients],
              distributedAt,
            }
          : update
      )
    );

    closeModals();
    navigate("/staff/history");
  };

  // --------------------------------------------------
  // GET RECIPIENT NAMES
  // --------------------------------------------------

  const getRecipientNames = (recipientIds = []) =>
    recipientIds
      .map((id) => demoRecipients.find((item) => item.id === id)?.name)
      .filter(Boolean);

  // --------------------------------------------------
  // OUTLET CONTEXT
  // --------------------------------------------------

  const contextValue = {
    updates,
    setUpdates,
    demoRecipients,

    selectedUpdate,
    setSelectedUpdate,

    selectedRecipients,
    setSelectedRecipients,

    showRecipients,
    setShowRecipients,

    showReview,
    setShowReview,

    pendingCount,
    distributedCount,

    filteredUpdates,
    searchTerm,
    setSearchTerm,

    filteredRecipients,
    allFilteredSelected,

    markAsDistributed,
    toggleRecipient,
    toggleAllRecipients,
    confirmDistribution,

    getRecipientNames,
    getPriorityStyle,
    getStatusStyle,
    handlePageChange,
  };

  // --------------------------------------------------
  // SIDEBAR CONTENT
  // --------------------------------------------------

  const sidebarContent = (
    <>
      <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
        <div>
          <h1 className="text-xl font-bold tracking-wide">
            IntelliTraffic
          </h1>
          <p className="mt-1 text-xs text-blue-200">Staff Portal</p>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-blue-100 transition hover:bg-white/10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-4 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-300">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => {
                  closeModals();
                  setSidebarOpen(false);
                }}
                className={({ isActive }) =>
                  `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                    isActive
                      ? "bg-[#006DAA] font-semibold text-white shadow-md"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="shrink-0 border-t border-white/10 p-5">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#006DAA] font-bold text-white">
            TS
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">Traffic Staff</p>
            <p className="mt-0.5 text-xs text-blue-200">Staff Member</p>
          </div>
        </div>
        <button
        type="button"
        onClick={() => navigate("/change-password")}
        className="mb-1 w-full rounded-xl px-3 py-2.5 text-left text-sm text-blue-100 hover:bg-white/10"
        >
        Change password
      </button>
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-200 transition hover:bg-red-500/10 hover:text-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </>
  );

  // --------------------------------------------------
  // MAIN RENDER
  // --------------------------------------------------

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#ecf1f8] text-slate-800">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-[#061A40]/60 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* MOBILE SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 flex-col bg-[#061A40] text-white shadow-xl transition-transform duration-300 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* DESKTOP SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden h-dvh w-64 flex-col bg-[#061A40] text-white shadow-xl transition-transform duration-300 lg:flex ${
          desktopSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* MAIN CONTENT */}
      <div
        className={`ml-0 flex min-h-screen min-w-0 w-full flex-col transition-[margin,width] duration-300 ${
          desktopSidebarOpen
            ? "lg:ml-64 lg:w-[calc(100%-16rem)]"
            : "lg:ml-0 lg:w-full"
        }`}
      >

        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-20 min-w-0 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 shadow-sm md:px-8">

          <div className="flex min-w-0 items-center gap-3">

            {/* MOBILE MENU */}
            <button
              type="button"
              className="shrink-0 rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={25} />
            </button>

            {/* DESKTOP SIDEBAR TOGGLE */}
            <button
              type="button"
              className="hidden shrink-0 rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:block"
              onClick={() =>
                setDesktopSidebarOpen((previous) => !previous)
              }
              aria-label={
                desktopSidebarOpen ? "Collapse sidebar" : "Expand sidebar"
              }
              title={
                desktopSidebarOpen ? "Collapse sidebar" : "Expand sidebar"
              }
            >
              <Menu size={25} />
            </button>

            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold text-[#061A40] md:text-xl">
                {activePage}
              </h2>

              <p className="hidden text-xs text-slate-500 sm:block">
                Traffic Staff Management Portal
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => handlePageChange("/staff/notifications")}
              className="relative rounded-full p-2.5 text-slate-600 transition hover:bg-blue-50 hover:text-[#006DAA]"
              aria-label="Notifications"
            >
              <Bell size={21} />

              {pendingCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
              )}
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-100 bg-blue-50 font-bold text-[#0353A4]">
              TS
            </div>
          </div>
        </header>

        {/* ROUTED PAGE CONTENT */}
        <main className="box-border min-w-0 w-full flex-1 overflow-x-clip p-4 md:p-6 xl:p-8">
          <Outlet context={contextValue} />
        </main>

        {/* FOOTER */}
        <footer className="mt-auto min-w-0 shrink-0 border-t border-slate-200 bg-white px-5 py-4 text-center text-xs text-slate-500">
          <span className="font-semibold text-[#0353A4]">
            IntelliTraffic AI
          </span>{" "}
          • Traffic Staff Portal • Demo data only
        </footer>
      </div>

      {/* --------------------------------------------------
          UPDATE DETAILS MODAL
      -------------------------------------------------- */}

      {selectedUpdate && !showRecipients && !showReview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#061A40]/60 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#006DAA]">
                  Traffic Authority Update
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#061A40]">
                  Update Details
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close update details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {selectedUpdate.id}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                    selectedUpdate.priority
                  )}`}
                >
                  {selectedUpdate.priority} Priority
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    selectedUpdate.status
                  )}`}
                >
                  {selectedUpdate.status}
                </span>
              </div>

              <div>
                <h4 className="text-xl font-bold text-[#061A40]">
                  {selectedUpdate.title}
                </h4>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {selectedUpdate.message}
                </p>
              </div>

              <div className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={17} className="shrink-0 text-[#006DAA]" />
                  {selectedUpdate.location}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock size={17} className="shrink-0 text-[#006DAA]" />
                  {selectedUpdate.time}
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModals}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>

                {selectedUpdate.status === "Pending" && (
                  <button
                    type="button"
                    onClick={() => markAsDistributed(selectedUpdate.id)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#006DAA] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0353A4]"
                  >
                    <Send size={16} />
                    Distribute Update
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------
          RECIPIENT SELECTION MODAL
      -------------------------------------------------- */}

      {showRecipients && selectedUpdate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#061A40]/60 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="my-auto flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-5">
              <div className="flex items-center gap-3">
                <Users size={21} className="text-[#006DAA]" />
                <div>
                  <h3 className="font-bold text-[#061A40]">
                    Select Recipients
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Choose who should receive this update.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close recipient selection"
              >
                <X size={21} />
              </button>
            </div>

            <div className="shrink-0 border-b border-slate-100 bg-slate-50 px-5 py-3">
              <p className="text-sm font-semibold text-[#061A40]">
                {selectedUpdate.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {selectedUpdate.location}
              </p>
            </div>

            <div className="min-h-0 space-y-4 overflow-y-auto p-5">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={recipientSearch}
                  onChange={(event) => setRecipientSearch(event.target.value)}
                  placeholder="Search recipients..."
                  className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#006DAA] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={allFilteredSelected}
                    onChange={toggleAllRecipients}
                    className="h-4 w-4 accent-[#006DAA]"
                  />
                  Select all shown
                </label>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {selectedRecipients.length} selected
                </span>
              </div>

              <div className="space-y-2">
                {filteredRecipients.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                    No recipients found.
                  </p>
                ) : (
                  filteredRecipients.map((recipient) => (
                    <label
                      key={recipient.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                        selectedRecipients.includes(recipient.id)
                          ? "border-blue-300 bg-blue-50"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedRecipients.includes(recipient.id)}
                        onChange={() => toggleRecipient(recipient.id)}
                        className="h-4 w-4 accent-[#006DAA]"
                      />

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {recipient.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#061A40]">
                          {recipient.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {recipient.role} • {recipient.location}
                        </p>
                      </div>

                      {selectedRecipients.includes(recipient.id) && (
                        <CheckCircle
                          size={18}
                          className="text-[#006DAA]"
                        />
                      )}
                    </label>
                  ))
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={closeModals}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                <ArrowLeft size={16} />
                Cancel
              </button>

              <button
                type="button"
                disabled={selectedRecipients.length === 0}
                onClick={() => {
                  setShowRecipients(false);
                  setShowReview(true);
                }}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#006DAA] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0353A4] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Review Distribution
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------------
          REVIEW DISTRIBUTION MODAL
      -------------------------------------------------- */}

      {showReview && selectedUpdate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#061A40]/60 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#006DAA]">
                  Final Confirmation
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#061A40]">
                  Review Distribution
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close review"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Traffic Update
                </p>

                <h4 className="mt-2 font-bold text-[#061A40]">
                  {selectedUpdate.title}
                </h4>

                <p className="mt-1 text-sm text-slate-600">
                  {selectedUpdate.location}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {selectedUpdate.message}
                </p>
              </div>

              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[#061A40]">
                  <Users size={17} />
                  Selected Recipients ({selectedRecipients.length})
                </h4>

                <div className="max-h-48 space-y-2 overflow-y-auto">
                  {demoRecipients
                    .filter((recipient) =>
                      selectedRecipients.includes(recipient.id)
                    )
                    .map((recipient) => (
                      <div
                        key={recipient.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 p-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {recipient.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {recipient.role} • {recipient.location}
                          </p>
                        </div>

                        <CheckCircle
                          size={18}
                          className="text-green-600"
                        />
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <AlertTriangle
                  size={19}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <p className="text-xs leading-5 text-amber-800">
                  Confirming will mark this update as distributed and add the
                  selected recipients to the distribution history.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setShowReview(false);
                    setShowRecipients(true);
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <button
                  type="button"
                  disabled={selectedRecipients.length === 0}
                  onClick={confirmDistribution}
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <CheckCircle size={17} />
                  Confirm Distribution
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StaffLayout;
