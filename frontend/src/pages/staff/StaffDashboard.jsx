
import { useOutletContext } from "react-router-dom";
import {
  Inbox,
  Clock,
  CheckCircle,
  AlertTriangle,
  MapPin,
  ArrowRight,
  Eye,
  Activity,
  Radio,
  ShieldCheck,
  CalendarDays,
  TrendingUp,
  Zap,
} from "lucide-react";

function StaffDashboard() {
  const {
    updates,
    pendingCount,
    distributedCount,
    setSelectedUpdate,
    getPriorityStyle,
    getStatusStyle,
    handlePageChange,
  } = useOutletContext();

  const recentUpdates = updates.slice(0, 5);

  return (
    <div className="space-y-7 pb-8">
      {/* Dashboard Welcome */}
      <section className="relative overflow-hidden rounded-2xl bg-[#061A40] p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-blue-300/10" />
        <div className="absolute -right-4 -top-10 h-48 w-48 rounded-full border border-blue-300/10" />

        <div className="relative z-10">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
              <Activity size={14} />
              TRAFFIC OPERATIONS
            </span>

            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Staff Workspace
            </span>
          </div>

          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome to IntelliTraffic AI
            </h1>

            <p className="mt-3 text-sm leading-6 text-blue-100/90 sm:text-base">
              Your central workspace for monitoring traffic alerts,
              reviewing operational updates, and coordinating information
              distribution across emergency response teams.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => handlePageChange("/staff/updates")}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-[#061A40] transition hover:bg-blue-50"
            >
              Review Updates
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => handlePageChange("/staff/history")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Distribution History
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 right-8 hidden items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-5 lg:flex">
          <div className="rounded-xl bg-blue-400/15 p-5">
            <Radio size={38} className="text-blue-200" />
          </div>
        </div>
      </section>

      {/* Section heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0353A4]">
            Operations overview
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#061A40]">
            Dashboard Summary
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick overview of your department's traffic update activity.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Updates"
          value={updates.length}
          subtitle="All received traffic alerts"
          icon={<Inbox size={21} />}
          color="blue"
        />

        <StatCard
          title="Pending Updates"
          value={pendingCount}
          subtitle="Awaiting review and distribution"
          icon={<Clock size={21} />}
          color="amber"
        />

        <StatCard
          title="Distributed Updates"
          value={distributedCount}
          subtitle="Successfully processed updates"
          icon={<CheckCircle size={21} />}
          color="green"
        />
      </div>

      {/* Operations status */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-blue-50 p-3 text-[#0353A4]">
            <ShieldCheck size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-[#061A40]">
              Distribution Overview
            </h3>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              {distributedCount} update(s) have been marked as distributed.
              Continue monitoring new traffic information.
            </p>
            <button
              onClick={() => handlePageChange("/staff/history")}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0353A4] hover:underline"
            >
              View distribution history
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div
          className={`flex items-start gap-4 rounded-2xl border p-5 shadow-sm ${
            pendingCount > 0
              ? "border-amber-200 bg-amber-50/70"
              : "border-emerald-200 bg-emerald-50/70"
          }`}
        >
          <div
            className={`rounded-xl p-3 ${
              pendingCount > 0
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700"
            }`}
          >
            {pendingCount > 0 ? (
              <AlertTriangle size={22} />
            ) : (
              <CheckCircle size={22} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3
              className={`font-bold ${
                pendingCount > 0 ? "text-amber-950" : "text-emerald-950"
              }`}
            >
              {pendingCount > 0
                ? "Updates Require Attention"
                : "All Updates Reviewed"}
            </h3>

            <p
              className={`mt-1 text-sm leading-5 ${
                pendingCount > 0 ? "text-amber-800" : "text-emerald-800"
              }`}
            >
              {pendingCount > 0
                ? `${pendingCount} update(s) are waiting for your review and distribution.`
                : "There are currently no pending updates requiring your attention."}
            </p>

            <button
              onClick={() => handlePageChange("/staff/updates")}
              className={`mt-3 inline-flex items-center gap-2 text-sm font-semibold hover:underline ${
                pendingCount > 0 ? "text-amber-900" : "text-emerald-900"
              }`}
            >
              {pendingCount > 0 ? "Review pending updates" : "Open updates"}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-blue-50 p-2 text-[#0353A4]">
                <TrendingUp size={18} />
              </div>
              <h2 className="text-lg font-bold text-[#061A40]">
                Recent Traffic Updates
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              The latest traffic alerts received by your department.
            </p>
          </div>

          <button
            onClick={() => handlePageChange("/staff/updates")}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-3.5 py-2 text-sm font-semibold text-[#0353A4] transition hover:bg-blue-50"
          >
            View All
            <ArrowRight size={15} />
          </button>
        </div>

        {recentUpdates.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="rounded-2xl bg-slate-100 p-4 text-slate-400">
              <Inbox size={30} />
            </div>
            <h3 className="mt-4 font-semibold text-slate-700">
              No traffic updates available
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
              New traffic alerts will appear here when they are received.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentUpdates.map((update, index) => (
              <div
                key={update.id}
                className="group flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 flex-1 gap-3">
                  <div className="mt-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-[#0353A4] sm:flex">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-800 transition group-hover:text-[#0353A4]">
                        {update.title}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${getPriorityStyle(
                          update.priority
                        )}`}
                      >
                        {update.priority}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-5 text-slate-600">
                      {update.message}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#0353A4]" />
                        {update.location || "Location unavailable"}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {update.date || "Date unavailable"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:justify-end sm:border-0 sm:pt-0">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                      update.status
                    )}`}
                  >
                    {update.status}
                  </span>

                  <button
                    onClick={() => setSelectedUpdate(update)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#0353A4] transition hover:border-[#0353A4] hover:bg-blue-50"
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {updates.length > 5 && (
          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3 text-center">
            <button
              onClick={() => handlePageChange("/staff/updates")}
              className="text-sm font-semibold text-[#0353A4] hover:underline"
            >
              View all {updates.length} updates
            </button>
          </div>
        )}
      </section>

      {/* Footer information */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Zap size={13} />
          IntelliTraffic AI · Traffic Staff Workspace
        </span>
        <span>Operational overview</span>
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon, color }) {
  const styles = {
    blue: {
      icon: "bg-blue-50 text-[#0353A4]",
      accent: "bg-[#0353A4]",
    },
    amber: {
      icon: "bg-amber-50 text-amber-700",
      accent: "bg-amber-500",
    },
    green: {
      icon: "bg-emerald-50 text-emerald-700",
      accent: "bg-emerald-500",
    },
  };

  const style = styles[color] || styles.blue;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
      <div
        className={`absolute bottom-0 left-0 top-0 w-1 ${style.accent}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-[#061A40]">
            {value}
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            {subtitle}
          </p>
        </div>

        <div
          className={`rounded-xl p-3 transition duration-200 group-hover:scale-105 ${style.icon}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StaffDashboard;
