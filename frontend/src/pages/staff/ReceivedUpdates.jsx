
import { useOutletContext } from "react-router-dom";
import {
  Search,
  MapPin,
  Clock,
  Eye,
  Inbox,
} from "lucide-react";

export default function ReceivedUpdates() {
  const {
    filteredUpdates = [],
    searchTerm,
    setSearchTerm,
    getPriorityStyle,
    getStatusStyle,
    setSelectedUpdate,
  } = useOutletContext();

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0353A4]">
          <Inbox size={16} />
          STAFF CONTROL CENTRE
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#061A40]">
          Received Traffic Updates
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View and manage traffic updates assigned to you.
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition focus-within:border-[#0353A4] focus-within:ring-2 focus-within:ring-blue-100">
        <Search size={19} className="shrink-0 text-slate-400" />

        <input
          type="text"
          placeholder="Search by title or location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* Updates */}
      <div className="space-y-4">
        <div>
          <h2 className="font-bold text-[#061A40]">
            Available Updates
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review incoming traffic alerts and their distribution status.
          </p>
        </div>

        {filteredUpdates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <Search size={25} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No matching updates found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try another search term or check back later.
            </p>
          </div>
        ) : (
          filteredUpdates.map((update) => (
            <div
              key={update.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#006DAA]/40"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div className="min-w-0 flex-1">
                  {/* Priority and status */}
                  <div className="mb-3 flex flex-wrap items-center gap-2">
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

                  {/* Update information */}
                  <h3 className="text-base font-bold text-[#061A40] sm:text-lg">
                    {update.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {update.message}
                  </p>

                  {/* Location and time */}
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={15} className="shrink-0" />
                      {update.location || "Location unavailable"}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Clock size={15} className="shrink-0" />
                      {update.time || update.date || "Time unavailable"}
                    </span>
                  </div>
                </div>

                {/* Details button */}
                <button
                  onClick={() => setSelectedUpdate(update)}
                  className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0353A4] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#003559]"
                >
                  <Eye size={17} />
                  Open Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
