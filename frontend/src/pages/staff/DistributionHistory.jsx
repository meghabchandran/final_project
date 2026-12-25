
import { useOutletContext } from "react-router-dom";
import {
  Users,
  MapPin,
  CheckCircle,
  History,
  CalendarDays,
} from "lucide-react";

export default function DistributionHistory() {
  const { updates = [], getRecipientNames } = useOutletContext();

  const distributedUpdates = updates.filter(
    (update) => update.status === "Distributed"
  );

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0353A4]">
          <History size={16} />
          STAFF CONTROL CENTRE
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#061A40]">
          Distribution History
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View the traffic updates that have been distributed to recipients.
        </p>
      </div>

      {/* Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">
              Total Distributed Updates
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#061A40]">
              {distributedUpdates.length}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Successfully distributed traffic alerts
            </p>
          </div>

          <div className="rounded-xl bg-green-50 p-3 text-green-700">
            <CheckCircle size={25} />
          </div>
        </div>
      </div>

      {/* Distribution records */}
      <div className="space-y-4">
        <div>
          <h2 className="font-bold text-[#061A40]">
            Distributed Updates
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review distribution records and their selected recipients.
          </p>
        </div>

        {distributedUpdates.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <History size={26} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No distribution history available
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Distributed traffic updates will appear here.
            </p>
          </div>
        ) : (
          distributedUpdates.map((update) => {
            const recipientNames =
              getRecipientNames?.(update.recipients) || [];

            return (
              <div
                key={update.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#006DAA]/40"
              >
                {/* Update details */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      {update.id}
                    </p>

                    <h3 className="mt-1 text-base font-bold text-[#061A40] sm:text-lg">
                      {update.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                      <MapPin size={15} className="shrink-0" />
                      {update.location || "Location unavailable"}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <CalendarDays size={14} />
                      {update.distributedAt || update.date || update.time || "Date unavailable"}
                    </p>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                    <CheckCircle size={14} />
                    Distributed
                  </span>
                </div>

                {/* Recipients */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Users size={17} className="text-[#0353A4]" />
                    Recipients
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700">
                      {recipientNames.length}
                    </span>
                  </p>

                  {recipientNames.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {recipientNames.map((name, index) => (
                        <span
                          key={`${name}-${index}`}
                          className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400">
                      Recipient details are not available for this demo update.
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
