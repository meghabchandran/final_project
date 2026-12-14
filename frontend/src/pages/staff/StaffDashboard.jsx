
import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Inbox,
  History,
  Bell,
  User,
  LogOut,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Menu,
  X,
  Search,
  Eye,
  Users,
  Send,
  ClipboardCheck,
  CheckSquare,
  Square,
} from "lucide-react";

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

const demoRecipients = [
  {
    id: "USR-001",
    name: "Arun Kumar",
    role: "Citizen",
    location: "Kochi",
  },
  {
    id: "USR-002",
    name: "Anjali Menon",
    role: "Citizen",
    location: "Edappally",
  },
  {
    id: "USR-003",
    name: "Rahul Das",
    role: "Ambulance Driver",
    location: "Vyttila",
  },
  {
    id: "USR-004",
    name: "Sneha Thomas",
    role: "Citizen",
    location: "Kakkanad",
  },
  {
    id: "USR-005",
    name: "Aster Medcity",
    role: "Hospital",
    location: "Cheranalloor",
  },
];

export default function StaffDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [updates, setUpdates] = useState(initialUpdates);

  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [selectedRecipients, setSelectedRecipients] = useState([]);

  const [showRecipients, setShowRecipients] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [recipientSearch, setRecipientSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingCount = updates.filter(
    (update) => update.status === "Pending"
  ).length;

  const distributedCount = updates.filter(
    (update) => update.status === "Distributed"
  ).length;

  const filteredUpdates = updates.filter((update) =>
    `${update.title} ${update.location}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const filteredRecipients = useMemo(
    () =>
      demoRecipients.filter((recipient) =>
        `${recipient.name} ${recipient.role} ${recipient.location}`
          .toLowerCase()
          .includes(recipientSearch.toLowerCase())
      ),
    [recipientSearch]
  );

  const allFilteredSelected =
    filteredRecipients.length > 0 &&
    filteredRecipients.every((recipient) =>
      selectedRecipients.includes(recipient.id)
    );

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Received Updates", icon: Inbox },
    { name: "Distribution History", icon: History },
    { name: "Notifications", icon: Bell },
    { name: "Profile", icon: User },
  ];

  const handlePageChange = (page) => {
    setActivePage(page);
    setSelectedUpdate(null);
    setShowRecipients(false);
    setShowReview(false);
    setSidebarOpen(false);
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") {
      return "bg-red-100 text-red-700";
    }

    if (priority === "Medium") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-green-100 text-green-700";
  };

  const getStatusStyle = (status) => {
    return status === "Pending"
      ? "bg-orange-100 text-orange-700"
      : "bg-green-100 text-green-700";
  };

  const markAsDistributed = (id) => {
    const update = updates.find((item) => item.id === id);

    if (!update || update.status === "Distributed") return;

    setSelectedUpdate(update);
    setSelectedRecipients([]);
    setRecipientSearch("");
    setShowRecipients(true);
  };

  const toggleRecipient = (id) => {
    setSelectedRecipients((previous) =>
      previous.includes(id)
        ? previous.filter((recipientId) => recipientId !== id)
        : [...previous, id]
    );
  };

  const toggleAllRecipients = () => {
    if (allFilteredSelected) {
      const filteredIds = filteredRecipients.map(
        (recipient) => recipient.id
      );

      setSelectedRecipients((previous) =>
        previous.filter((id) => !filteredIds.includes(id))
      );
    } else {
      setSelectedRecipients((previous) => [
        ...new Set([
          ...previous,
          ...filteredRecipients.map((recipient) => recipient.id),
        ]),
      ]);
    }
  };

  const openReview = () => {
    if (selectedRecipients.length === 0) {
      alert("Please select at least one recipient.");
      return;
    }

    setShowRecipients(false);
    setShowReview(true);
  };

  const confirmDistribution = () => {
    if (!selectedUpdate || selectedRecipients.length === 0) return;

    setUpdates((previous) =>
      previous.map((update) =>
        update.id === selectedUpdate.id
          ? {
              ...update,
              status: "Distributed",
              recipients: [...selectedRecipients],
            }
          : update
      )
    );

    setShowReview(false);
    setShowRecipients(false);
    setSelectedRecipients([]);
    setSelectedUpdate(null);
    setRecipientSearch("");
    setActivePage("Distribution History");

    alert(
      "Traffic update successfully distributed to selected recipients!"
    );
  };

  const getRecipientNames = (recipientIds = []) => {
    return recipientIds
      .map(
        (id) =>
          demoRecipients.find((recipient) => recipient.id === id)?.name
      )
      .filter(Boolean);
  };

  const closeUpdateDetails = () => {
    setSelectedUpdate(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#061A40] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              IntelliTraffic
            </h1>
            <p className="mt-1 text-xs text-blue-200">Staff Portal</p>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-blue-300">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => handlePageChange(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    activePage === item.name
                      ? "bg-[#006DAA] font-semibold text-white"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-bold">
              TS
            </div>

            <div>
              <p className="text-sm font-semibold">Traffic Staff</p>
              <p className="text-xs text-blue-200">Staff Member</p>
            </div>
          </div>

          <button
            onClick={() =>
              alert("Demo logout. Authentication will be connected later.")
            }
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-200 hover:bg-white/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 shadow-sm md:px-8">
          <div className="flex items-center gap-3">
            <button
              className="text-slate-700 lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={25} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-[#061A40] md:text-xl">
                {activePage}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Traffic Staff Management Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handlePageChange("Notifications")}
              className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Notifications"
            >
              <Bell size={21} />

              {pendingCount > 0 && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
              )}
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-[#0353A4]">
              TS
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {/* Dashboard */}
          {activePage === "Dashboard" && (
            <>
              <div className="mb-7">
                <h2 className="text-2xl font-bold text-[#061A40]">
                  Welcome, Traffic Staff!
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Manage received traffic updates and distribute important
                  information to individual users.
                </p>
              </div>

              <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                <div className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Total Received Updates
                      </p>
                      <h3 className="mt-2 text-3xl font-bold text-[#061A40]">
                        {updates.length}
                      </h3>
                    </div>

                    <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                      <Inbox size={25} />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Pending Updates
                      </p>
                      <h3 className="mt-2 text-3xl font-bold text-orange-600">
                        {pendingCount}
                      </h3>
                    </div>

                    <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                      <Clock size={25} />
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Distributed Updates
                      </p>
                      <h3 className="mt-2 text-3xl font-bold text-green-600">
                        {distributedCount}
                      </h3>
                    </div>

                    <div className="rounded-xl bg-green-100 p-3 text-green-600">
                      <CheckCircle size={25} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#061A40]">
                      Recent Traffic Updates
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Updates received from Traffic Admin
                    </p>
                  </div>

                  <button
                    onClick={() => handlePageChange("Received Updates")}
                    className="flex items-center gap-2 text-sm font-semibold text-[#0353A4] hover:underline"
                  >
                    View All <ArrowRight size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  {updates.slice(0, 3).map((update) => (
                    <div
                      key={update.id}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 md:flex-row md:items-center"
                    >
                      <div className="flex gap-3">
                        <div className="mt-1 rounded-lg bg-blue-50 p-2 text-blue-700">
                          <AlertTriangle size={20} />
                        </div>

                        <div>
                          <h4 className="font-semibold text-slate-800">
                            {update.title}
                          </h4>
                          <p className="mt-1 text-sm text-slate-500">
                            {update.location}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {update.time}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                            update.priority
                          )}`}
                        >
                          {update.priority}
                        </span>

                        <button
                          onClick={() => setSelectedUpdate(update)}
                          className="rounded-lg bg-[#0353A4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003559]"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Received Updates */}
          {activePage === "Received Updates" && (
            <>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-[#061A40]">
                  Received Traffic Updates
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  View and manage traffic updates assigned to you.
                </p>
              </div>

              <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <Search size={20} className="text-slate-400" />

                <input
                  type="text"
                  placeholder="Search by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>

              <div className="space-y-4">
                {filteredUpdates.length === 0 ? (
                  <div className="rounded-xl bg-white p-10 text-center text-slate-500">
                    No matching updates found.
                  </div>
                ) : (
                  filteredUpdates.map((update) => (
                    <div
                      key={update.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                                update.priority
                              )}`}
                            >
                              {update.priority} Priority
                            </span>

                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                update.status
                              )}`}
                            >
                              {update.status}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-[#061A40]">
                            {update.title}
                          </h3>

                          <p className="mt-2 text-sm text-slate-500">
                            {update.message}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <MapPin size={15} />
                              {update.location}
                            </span>

                            <span className="flex items-center gap-1">
                              <Clock size={15} />
                              {update.time}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => setSelectedUpdate(update)}
                          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0353A4] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#003559]"
                        >
                          <Eye size={17} />
                          Open Details
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {/* Distribution History */}
          {activePage === "Distribution History" && (
            <>
              <h2 className="mb-2 text-xl font-bold text-[#061A40]">
                Distribution History
              </h2>

              <p className="mb-6 text-sm text-slate-500">
                View traffic updates distributed to selected users.
              </p>

              <div className="space-y-4">
                {updates.filter(
                  (update) => update.status === "Distributed"
                ).length === 0 ? (
                  <div className="rounded-xl bg-white p-10 text-center text-slate-500">
                    No distribution history available.
                  </div>
                ) : (
                  updates
                    .filter((update) => update.status === "Distributed")
                    .map((update) => (
                      <div
                        key={update.id}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-xs text-slate-400">
                              {update.id}
                            </p>

                            <h3 className="mt-1 font-bold text-[#061A40]">
                              {update.title}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                              {update.location}
                            </p>
                          </div>

                          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                            Distributed
                          </span>
                        </div>

                        <div className="mt-4 border-t border-slate-100 pt-4">
                          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <Users size={17} />
                            Recipients
                          </p>

                          {getRecipientNames(update.recipients).length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                              {getRecipientNames(update.recipients).map(
                                (name) => (
                                  <span
                                    key={name}
                                    className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800"
                                  >
                                    {name}
                                  </span>
                                )
                              )}
                            </div>
                          ) : (
                            <p className="text-sm text-slate-400">
                              Recipient details are not available for this
                              demo update.
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                )}
              </div>
            </>
          )}

          {/* Notifications */}
          {activePage === "Notifications" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <Bell className="text-blue-700" size={25} />
                <h2 className="text-xl font-bold text-[#061A40]">
                  Notifications
                </h2>
              </div>

              <p className="text-sm text-slate-500">
                Your traffic update notifications will appear here.
              </p>

              <div className="mt-6 rounded-xl bg-blue-50 p-5 text-sm text-blue-800">
                You have {pendingCount} pending traffic updates to review.
              </div>

              {updates
                .filter((update) => update.status === "Pending")
                .map((update) => (
                  <div
                    key={update.id}
                    className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-[#061A40]">
                        {update.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {update.location} • {update.time}
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedUpdate(update)}
                      className="rounded-lg bg-[#0353A4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#003559]"
                    >
                      View Update
                    </button>
                  </div>
                ))}
            </div>
          )}

          {/* Profile */}
          {activePage === "Profile" && (
            <div className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-800">
                TS
              </div>

              <h2 className="text-xl font-bold text-[#061A40]">
                Traffic Staff
              </h2>

              <p className="mt-1 text-sm text-slate-500">Staff Member</p>

              <div className="mt-6 space-y-4 border-t border-slate-100 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Role</span>
                  <span className="font-semibold">Traffic Staff</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Portal</span>
                  <span className="font-semibold">IntelliTraffic AI</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Account</span>
                  <span className="font-semibold text-green-600">Demo</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Update Details Popup */}
      {selectedUpdate && !showRecipients && !showReview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#061A40]">
                Update Details
              </h2>

              <button
                onClick={closeUpdateDetails}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close update details"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-400">Update ID</p>
                <p className="font-semibold">{selectedUpdate.id}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Title</p>
                <p className="font-semibold">{selectedUpdate.title}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Full Message</p>
                <p className="text-sm leading-6 text-slate-600">
                  {selectedUpdate.message}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Affected Location</p>
                <p className="flex items-center gap-2 text-sm font-medium">
                  <MapPin size={16} />
                  {selectedUpdate.location}
                </p>
              </div>

              <div className="flex gap-3">
                <div>
                  <p className="text-xs text-slate-400">Priority</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(
                      selectedUpdate.priority
                    )}`}
                  >
                    {selectedUpdate.priority}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Status</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                      selectedUpdate.status
                    )}`}
                  >
                    {selectedUpdate.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-end gap-3">
              <button
                onClick={closeUpdateDetails}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>

              {selectedUpdate.status === "Pending" && (
                <button
                  onClick={() => markAsDistributed(selectedUpdate.id)}
                  className="rounded-lg bg-[#0353A4] px-5 py-2 text-sm font-semibold text-white hover:bg-[#003559]"
                >
                  Distribute
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recipient Selection Popup */}
      {showRecipients && selectedUpdate && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#061A40]">
                  Select Recipients
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Choose individual users for this update.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowRecipients(false);
                  setSelectedUpdate(null);
                  setSelectedRecipients([]);
                  setRecipientSearch("");
                }}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close recipient selection"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mb-4 rounded-lg bg-blue-50 p-3">
              <p className="font-semibold text-[#061A40]">
                {selectedUpdate.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {selectedUpdate.location}
              </p>
            </div>

            <div className="mb-4 flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                value={recipientSearch}
                onChange={(e) => setRecipientSearch(e.target.value)}
                placeholder="Search recipients..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-700">
                Available Users
              </p>

              <span className="text-xs font-semibold text-blue-700">
                {selectedRecipients.length} selected
              </span>
            </div>

            <button
              type="button"
              onClick={toggleAllRecipients}
              disabled={filteredRecipients.length === 0}
              className="mb-3 flex w-full items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-left text-sm font-semibold text-blue-800 hover:bg-blue-100 disabled:opacity-50"
            >
              {allFilteredSelected ? (
                <CheckSquare size={18} />
              ) : (
                <Square size={18} />
              )}
              {allFilteredSelected
                ? "Deselect all shown recipients"
                : "Select all shown recipients"}
            </button>

            <div className="max-h-64 space-y-3 overflow-y-auto">
              {filteredRecipients.length === 0 ? (
                <p className="rounded-lg bg-slate-50 p-5 text-center text-sm text-slate-500">
                  No recipients found.
                </p>
              ) : (
                filteredRecipients.map((recipient) => (
                  <label
                    key={recipient.id}
                    className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRecipients.includes(recipient.id)}
                      onChange={() => toggleRecipient(recipient.id)}
                      className="h-4 w-4 accent-blue-700"
                    />

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {recipient.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {recipient.role} • {recipient.location}
                      </p>
                    </div>
                  </label>
                ))
              )}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowRecipients(false);
                  setSelectedUpdate(null);
                  setSelectedRecipients([]);
                  setRecipientSearch("");
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                disabled={selectedRecipients.length === 0}
                onClick={openReview}
                className="flex items-center gap-2 rounded-lg bg-[#0353A4] px-5 py-2 text-sm font-semibold text-white hover:bg-[#003559] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Review Distribution Popup */}
      {showReview && selectedUpdate && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
                <ClipboardCheck size={25} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#061A40]">
                  Review Distribution
                </h2>
                <p className="text-xs text-slate-500">
                  Verify the details before confirming.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-400">Traffic Update</p>
                <p className="mt-1 font-semibold text-[#061A40]">
                  {selectedUpdate.title}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedUpdate.location}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {selectedUpdate.message}
                </p>
              </div>

              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Users size={17} />
                  Selected Recipients ({selectedRecipients.length})
                </p>

                <div className="space-y-2">
                  {demoRecipients
                    .filter((recipient) =>
                      selectedRecipients.includes(recipient.id)
                    )
                    .map((recipient) => (
                      <div
                        key={recipient.id}
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
                      >
                        <div>
                          <p className="text-sm font-semibold">
                            {recipient.name}
                          </p>
                          <p className="text-xs text-slate-500">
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

              <div className="rounded-lg bg-yellow-50 p-3 text-xs leading-5 text-yellow-800">
                Please verify the selected recipients before confirming this
                distribution.
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                onClick={() => {
                  setShowReview(false);
                  setShowRecipients(true);
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Back
              </button>

              <button
                onClick={confirmDistribution}
                className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                <Send size={16} />
                Confirm Distribution
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Notice */}
      <div className="border-t border-slate-200 bg-white px-5 py-3 text-center text-xs text-slate-500 lg:ml-64">
        IntelliTraffic AI • Traffic Staff Portal • Demo data only
      </div>
    </div>
  );
}
