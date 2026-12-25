
import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Info,
  Clock,
  Search,
  CheckCheck,
  MapPin,
  X,
  ArrowUpRight,
  Inbox,
  Activity,
  Filter,
} from "lucide-react";

export default function StaffNotifications() {
  const { updates = [] } = useOutletContext();

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [readNotifications, setReadNotifications] = useState(["completed"]);
  const [selectedUpdate, setSelectedUpdate] = useState(null);

  // --------------------------------------------------
  // COUNTS
  // --------------------------------------------------

  const pendingCount = updates.filter(
    (update) => update.status === "Pending"
  ).length;

  const distributedCount = updates.filter(
    (update) => update.status === "Distributed"
  ).length;

  // --------------------------------------------------
  // GENERATE NOTIFICATIONS
  // --------------------------------------------------

  const notifications = useMemo(() => {
    const updateNotifications = updates.map((update) => ({
      id: update.id,
      title: update.title,
      message: update.message,
      time: update.time,
      type: update.priority === "High" ? "warning" : "info",
      priority: update.priority,
      status: update.status,
      location: update.location,
      updateId: update.id,
      category: "Traffic Update",
    }));

    const generatedNotifications = [];

    if (pendingCount > 0) {
      generatedNotifications.push({
        id: "reminder",
        title: "Distribution Reminder",
        message: `You have ${pendingCount} pending traffic update${
          pendingCount > 1 ? "s" : ""
        }. Review and distribute them to the relevant recipients.`,
        time: "Action Required",
        type: "warning",
        category: "Reminder",
      });
    }

    if (distributedCount > 0) {
      generatedNotifications.push({
        id: "completed",
        title: "Distribution Completed",
        message: `${distributedCount} traffic update${
          distributedCount > 1 ? "s have" : " has"
        } been successfully distributed to selected recipients.`,
        time: "Distribution Activity",
        type: "success",
        category: "System Activity",
      });
    }

    return [...generatedNotifications, ...updateNotifications];
  }, [updates, pendingCount, distributedCount]);

  // --------------------------------------------------
  // READ STATUS
  // --------------------------------------------------

  const unreadCount = notifications.filter(
    (item) => !readNotifications.includes(item.id)
  ).length;

  const markAsRead = (id) => {
    setReadNotifications((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const markAllAsRead = () => {
    setReadNotifications(notifications.map((item) => item.id));
  };

  // --------------------------------------------------
  // SEARCH AND FILTER
  // --------------------------------------------------

  const filteredNotifications = notifications.filter((item) => {
    const matchesSearch = [
      item.title,
      item.message,
      item.location || "",
      item.category,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const isRead = readNotifications.includes(item.id);

    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Unread" && !isRead) ||
      (activeFilter === "Read" && isRead);

    return matchesSearch && matchesFilter;
  });

  // --------------------------------------------------
  // ICON STYLES
  // --------------------------------------------------

  const getIcon = (type) => {
    if (type === "success") return CheckCircle;
    if (type === "warning") return AlertTriangle;
    return Info;
  };

  const getStyle = (type) => {
    if (type === "success") {
      return "border-green-100 bg-green-50 text-green-600";
    }

    if (type === "warning") {
      return "border-amber-100 bg-amber-50 text-amber-600";
    }

    return "border-blue-100 bg-blue-50 text-blue-600";
  };

  const getPriorityStyle = (priority) => {
    if (priority === "High") {
      return "bg-red-50 text-red-700";
    }

    if (priority === "Medium") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-green-50 text-green-700";
  };

  // --------------------------------------------------
  // OPEN UPDATE DETAILS
  // --------------------------------------------------

  const openUpdate = (notification) => {
    const update = updates.find(
      (item) => item.id === notification.updateId
    );

    if (!update) return;

    markAsRead(notification.id);
    setSelectedUpdate(update);
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="mx-auto box-border w-full min-w-0 max-w-none space-y-6">

      {/* PAGE HEADER */}

      <div className="flex min-w-0 flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#006DAA]">
            <Activity size={15} />
            Staff Communication Centre
          </div>

          <h1 className="break-words text-2xl font-bold tracking-tight text-[#061A40] md:text-3xl">
            Notifications
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Monitor traffic authority updates, distribution activities
            and important system notifications.
          </p>
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#006DAA]">
              <Bell size={19} />
            </div>

            <div>
              <p className="text-lg font-bold leading-5 text-[#061A40]">
                {unreadCount}
              </p>

              <p className="mt-1 whitespace-nowrap text-xs text-slate-500">
                Unread alerts
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-[#006DAA] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0353A4] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCheck size={17} className="shrink-0" />
            <span>Mark all as read</span>
          </button>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* TOTAL */}

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#006DAA]">
              <Bell size={21} />
            </div>

            <span className="text-xs font-semibold text-blue-600">
              All alerts
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold text-[#061A40]">
            {notifications.length}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Total Notifications
          </p>
        </div>

        {/* UNREAD */}

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Inbox size={21} />
            </div>

            <span className="text-xs font-semibold text-indigo-600">
              Attention
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold text-[#061A40]">
            {unreadCount}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Unread Notifications
          </p>
        </div>

        {/* PENDING */}

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock size={21} />
            </div>

            <span className="text-xs font-semibold text-amber-600">
              Action required
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold text-[#061A40]">
            {pendingCount}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Pending Updates
          </p>
        </div>

        {/* DISTRIBUTED */}

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <CheckCircle size={21} />
            </div>

            <span className="text-xs font-semibold text-green-600">
              Completed
            </span>
          </div>

          <p className="mt-5 text-3xl font-bold text-[#061A40]">
            {distributedCount}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Distributed Updates
          </p>
        </div>
      </div>

      {/* NOTIFICATION PANEL */}

      <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* PANEL HEADER */}

        <div className="border-b border-slate-100 p-5 md:p-6">
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-[#061A40]">
                Recent Notifications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest traffic alerts and system activities.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
              Demo notification centre
            </div>
          </div>

          {/* SEARCH AND FILTERS */}

          <div className="mt-5 flex min-w-0 flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">

            {/* SEARCH */}

            <div className="relative w-full min-w-0 xl:max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search notifications..."
                className="box-border w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#006DAA] focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* FILTERS */}

            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="mr-1 flex items-center gap-1 text-xs font-semibold text-slate-500">
                <Filter size={14} />
                Filter:
              </span>

              {["All", "Unread", "Read"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-[#061A40] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {filter}

                  {filter === "Unread" && unreadCount > 0 && (
                    <span className="ml-1.5">
                      ({unreadCount})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* NOTIFICATION LIST */}

        <div className="w-full min-w-0 divide-y divide-slate-100">
          {filteredNotifications.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Bell size={28} />
              </div>

              <h3 className="mt-4 font-bold text-[#061A40]">
                No notifications found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {searchTerm
                  ? "Try changing your search keywords."
                  : "There are no notifications in this category."}
              </p>

              {(searchTerm || activeFilter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm("");
                    setActiveFilter("All");
                  }}
                  className="mt-4 text-sm font-semibold text-[#006DAA] hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const Icon = getIcon(notification.type);
              const isRead = readNotifications.includes(notification.id);

              return (
                <div
                  key={notification.id}
                  className={`flex w-full min-w-0 flex-col gap-4 overflow-hidden p-5 transition hover:bg-slate-50 md:p-6 xl:flex-row xl:items-start ${
                    !isRead ? "bg-blue-50/30" : "bg-white"
                  }`}
                >
                  {/* ICON */}

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${getStyle(
                      notification.type
                    )}`}
                  >
                    <Icon size={22} />
                  </div>

                  {/* CONTENT */}

                  <div className="w-full min-w-0 flex-1">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h3 className="break-words text-sm font-bold text-[#061A40] md:text-base">
                        {notification.title}
                      </h3>

                      {!isRead && (
                        <span className="shrink-0 rounded-full bg-blue-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-blue-700">
                          New
                        </span>
                      )}

                      {notification.priority && (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getPriorityStyle(
                            notification.priority
                          )}`}
                        >
                          {notification.priority} Priority
                        </span>
                      )}
                    </div>

                    <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                      {notification.message}
                    </p>

                    {/* METADATA */}

                    <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock size={13} className="shrink-0" />
                        {notification.time}
                      </span>

                      {notification.location && (
                        <span className="flex min-w-0 items-center gap-1.5 text-xs text-slate-400">
                          <MapPin size={13} className="shrink-0" />
                          <span className="break-words">
                            {notification.location}
                          </span>
                        </span>
                      )}

                      <span className="text-xs font-medium text-slate-400">
                        {notification.category}
                      </span>
                    </div>

                    {/* STATUS */}

                    {notification.status && (
                      <div className="mt-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            notification.status === "Pending"
                              ? "bg-orange-50 text-orange-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {notification.status === "Pending" ? (
                            <Clock size={13} />
                          ) : (
                            <CheckCircle size={13} />
                          )}

                          {notification.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ACTIONS */}

                  <div className="flex w-full min-w-0 flex-wrap items-center gap-2 xl:ml-3 xl:w-40 xl:shrink-0 xl:flex-col xl:items-stretch">
                    {notification.updateId && (
                      <button
                        type="button"
                        onClick={() => openUpdate(notification)}
                        className="flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#006DAA] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0353A4] xl:w-full xl:flex-none"
                      >
                        View Update
                        <ArrowUpRight size={15} className="shrink-0" />
                      </button>
                    )}

                    {!isRead && (
                      <button
                        type="button"
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        aria-label={`Mark ${notification.title} as read`}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-green-200 hover:bg-green-50 hover:text-green-600 xl:w-full"
                      >
                        <CheckCheck size={17} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* PANEL FOOTER */}

        <div className="flex min-w-0 flex-col justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center md:px-6">
          <p className="text-xs text-slate-500">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </p>

          <p className="text-xs font-medium text-slate-400">
            IntelliTraffic AI • Staff Portal
          </p>
        </div>
      </div>

      {/* VIEW UPDATE MODAL */}

      {selectedUpdate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#061A40]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* MODAL HEADER */}

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#006DAA]">
                  Traffic Authority
                </p>

                <h3 className="mt-1 text-lg font-bold text-[#061A40]">
                  Traffic Update Details
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close update details"
              >
                <X size={21} />
              </button>
            </div>

            {/* MODAL BODY */}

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
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    selectedUpdate.status === "Pending"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {selectedUpdate.status}
                </span>
              </div>

              <div>
                <h4 className="break-words text-xl font-bold leading-snug text-[#061A40]">
                  {selectedUpdate.title}
                </h4>

                <p className="mt-3 break-words text-sm leading-7 text-slate-600">
                  {selectedUpdate.message}
                </p>
              </div>

              <div className="grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-2">
                <div className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
                  <MapPin size={17} className="shrink-0 text-[#006DAA]" />
                  <span className="break-words">
                    {selectedUpdate.location}
                  </span>
                </div>

                <div className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
                  <Clock size={17} className="shrink-0 text-[#006DAA]" />
                  <span>{selectedUpdate.time}</span>
                </div>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedUpdate(null)}
                  className="rounded-xl bg-[#006DAA] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0353A4]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
