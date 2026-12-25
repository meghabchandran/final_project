
import { useOutletContext } from "react-router-dom";
import {
  Inbox,
  Clock,
  CheckCircle,
  AlertTriangle,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function StaffHome() {
  const {
    updates,
    pendingCount,
    distributedCount,
    getPriorityStyle,
    setSelectedUpdate,
    handlePageChange,
  } = useOutletContext();

  const stats = [
    {
      title: "Total Received Updates",
      value: updates.length,
      icon: Inbox,
      color: "text-blue-700",
      bg: "bg-blue-100",
      border: "border-blue-100",
    },
    {
      title: "Pending Updates",
      value: pendingCount,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-100",
      border: "border-orange-100",
    },
    {
      title: "Distributed Updates",
      value: distributedCount,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-100",
      border: "border-green-100",
    },
  ];

  return (
    <div>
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
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className={`rounded-2xl border ${stat.border} bg-white p-5 shadow-sm`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>
                  <h3 className={`mt-2 text-3xl font-bold ${stat.color}`}>
                    {stat.value}
                  </h3>
                </div>

                <div className={`rounded-xl ${stat.bg} p-3 ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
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
            onClick={() => handlePageChange("/staff/updates")}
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
                  <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
                    <MapPin size={14} />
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
    </div>
  );
}
