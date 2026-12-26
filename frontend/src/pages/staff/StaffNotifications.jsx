import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Bell, CheckCircle, AlertTriangle, Info, Clock, Search, CheckCheck,
  MapPin, ArrowUpRight, Inbox, Activity,
} from "lucide-react";

const typeStyles = {
  success: { icon: CheckCircle, style: "bg-green-50 text-green-600" },
  warning: { icon: AlertTriangle, style: "bg-amber-50 text-amber-600" },
  info: { icon: Info, style: "bg-pale-sky-50 text-pale-sky-600" },
};

const priorityStyles = {
  High: "bg-red-50 text-red-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-green-50 text-green-700",
};

export default function StaffNotifications() {
  // setSelectedUpdate opens the popup in StaffLayout, which can distribute
  const { updates = [], setSelectedUpdate } = useOutletContext();

  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [readIds, setReadIds] = useState(["completed"]);

  const pendingCount = updates.filter((u) => u.status === "Pending").length;
  const distributedCount = updates.filter((u) => u.status === "Distributed").length;

  const notifications = [
    pendingCount > 0 && {
      id: "reminder",
      title: "Distribution Reminder",
      message: `You have ${pendingCount} pending traffic update(s). Review and distribute them to the relevant recipients.`,
      time: "Action Required",
      type: "warning",
      category: "Reminder",
    },
    distributedCount > 0 && {
      id: "completed",
      title: "Distribution Completed",
      message: `${distributedCount} traffic update(s) have been distributed to selected recipients.`,
      time: "Distribution Activity",
      type: "success",
      category: "System Activity",
    },
    ...updates.map((update) => ({
      ...update,
      type: update.priority === "High" ? "warning" : "info",
      category: "Traffic Update",
      update,
    })),
  ].filter(Boolean);

  const unreadCount = notifications.filter((n) => !readIds.includes(n.id)).length;

  const markAsRead = (id) =>
    setReadIds((previous) => (previous.includes(id) ? previous : [...previous, id]));

  const openUpdate = (item) => {
    markAsRead(item.id);
    setSelectedUpdate(item.update);
  };

  const visible = notifications.filter((item) => {
    const text = `${item.title} ${item.message} ${item.location || ""} ${item.category}`;
    const isRead = readIds.includes(item.id);

    return (
      text.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (activeFilter === "All" || (activeFilter === "Read") === isRead)
    );
  });

  const stats = [
    { label: "Total Notifications", value: notifications.length, icon: Bell, style: "bg-pale-sky-50 text-pale-sky-600" },
    { label: "Unread Notifications", value: unreadCount, icon: Inbox, style: "bg-indigo-50 text-indigo-600" },
    { label: "Pending Updates", value: pendingCount, icon: Clock, style: "bg-amber-50 text-amber-600" },
    { label: "Distributed Updates", value: distributedCount, icon: CheckCircle, style: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Page header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-pale-sky-500">
            <Activity size={15} />
            Staff Communication Centre
          </p>
          <h1 className="text-2xl font-bold text-pale-sky-900 md:text-3xl">Notifications</h1>
          <p className="mt-2 text-sm text-slate-500">
            Traffic authority updates, distribution activity and system notifications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setReadIds(notifications.map((n) => n.id))}
          disabled={unreadCount === 0}
          className="primary-button shrink-0 text-sm"
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, style }) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${style}`}>
              <Icon size={21} />
            </div>
            <p className="mt-4 text-3xl font-bold text-pale-sky-900">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{label}</p>
          </div>
        ))}
      </div>

      {/* Notification panel */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-pale-sky-500 focus:bg-white focus:ring-2 focus:ring-pale-sky-100"
            />
          </div>

          <div className="flex gap-2">
            {["All", "Unread", "Read"].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                  activeFilter === filter
                    ? "bg-pale-sky-900 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {filter}
                {filter === "Unread" && unreadCount > 0 && ` (${unreadCount})`}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {visible.length === 0 && (
            <div className="px-5 py-16 text-center">
              <Bell size={32} className="mx-auto text-slate-300" />
              <h3 className="mt-4 font-bold text-pale-sky-900">No notifications found</h3>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveFilter("All");
                }}
                className="mt-3 text-sm font-semibold text-pale-sky-500 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {visible.map((item) => {
            const { icon: Icon, style } = typeStyles[item.type];
            const isRead = readIds.includes(item.id);

            return (
              <div
                key={item.id}
                className={`flex flex-col gap-4 p-5 hover:bg-slate-50 md:flex-row md:items-start ${
                  isRead ? "" : "bg-pale-sky-50/50"
                }`}
              >
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${style}`}>
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-pale-sky-900">{item.title}</h3>
                    {!isRead && (
                      <span className="rounded-full bg-pale-sky-100 px-2.5 py-1 text-[10px] font-bold text-pale-sky-700">
                        NEW
                      </span>
                    )}
                    {item.priority && (
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${priorityStyles[item.priority]}`}>
                        {item.priority} Priority
                      </span>
                    )}
                    {item.status && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          item.status === "Pending" ? "bg-orange-50 text-orange-700" : "bg-green-50 text-green-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.message}</p>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} /> {item.time}
                    </span>
                    {item.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} /> {item.location}
                      </span>
                    )}
                    <span>{item.category}</span>
                  </div>
                </div>

                <div className="flex shrink-0 gap-2">
                  {item.update && (
                    <button type="button" onClick={() => openUpdate(item)} className="primary-button text-xs">
                      View Update <ArrowUpRight size={15} />
                    </button>
                  )}
                  {!isRead && (
                    <button
                      type="button"
                      onClick={() => markAsRead(item.id)}
                      title="Mark as read"
                      aria-label={`Mark ${item.title} as read`}
                      className="soft-button"
                    >
                      <CheckCheck size={17} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-slate-100 bg-slate-50 px-5 py-4 text-xs text-slate-500">
          Showing {visible.length} of {notifications.length} notifications
        </div>
      </div>
    </div>
  );
}