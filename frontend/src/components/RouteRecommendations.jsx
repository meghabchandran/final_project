
import { useState } from 'react'
import {
  Route,
  MapPin,
  Clock,
  Navigation,
  ArrowRight,
  TrendingDown,
  Zap,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Activity,
  Timer,
} from 'lucide-react'

function RouteRecommendations() {
  const [selectedRoute, setSelectedRoute] = useState(null)

  const routes = [
    {
      id: 1,
      from: 'MG Road',
      to: 'Edappally',
      originalTime: '35 minutes',
      alternativeTime: '22 minutes',
      savedMinutes: 13,
      status: 'Heavy Traffic',
      recommendation: 'Use Banerji Road as an alternative.',
      road: 'Banerji Road',
    },
    {
      id: 2,
      from: 'Vyttila',
      to: 'Kaloor',
      originalTime: '28 minutes',
      alternativeTime: '18 minutes',
      savedMinutes: 10,
      status: 'Moderate Traffic',
      recommendation: 'Use Sahodaran Ayyappan Road.',
      road: 'Sahodaran Ayyappan Road',
    },
    {
      id: 3,
      from: 'Palarivattom',
      to: 'Fort Kochi',
      originalTime: '40 minutes',
      alternativeTime: '30 minutes',
      savedMinutes: 10,
      status: 'Heavy Traffic',
      recommendation: 'Consider the alternative route through Thevara.',
      road: 'Thevara Route',
    },
  ]

  const totalSaved = routes.reduce(
    (total, route) => total + route.savedMinutes,
    0
  )

  const getTrafficStyle = (status) => {
    if (status === 'Heavy Traffic') {
      return 'border-red-200 bg-red-50 text-red-700'
    }

    return 'border-amber-200 bg-amber-50 text-amber-700'
  }

  const getTrafficDot = (status) => {
    return status === 'Heavy Traffic'
      ? 'bg-red-500'
      : 'bg-amber-500'
  }

  return (
    <section className="rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm sm:p-6">

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Route size={25} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              AI Route Recommendations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Intelligent alternative routes for congested roads.
            </p>
          </div>
        </div>

        <span className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          Route Analysis Active
        </span>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

        <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Routes Analysed
            </p>
            <Route size={19} className="text-pale-sky-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-pale-sky-950">
            {routes.length.toString().padStart(2, '0')}
          </h3>
        </div>

        <div className="rounded-xl border border-green-100 bg-green-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Time Saved Per Trip
            </p>
            <TrendingDown size={19} className="text-green-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-green-700">
            {totalSaved} min
          </h3>
        </div>

        <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Suggested Diversions
            </p>
            <Zap size={19} className="text-purple-600" />
          </div>
          <h3 className="mt-2 text-2xl font-bold text-pale-sky-950">
            {routes.length.toString().padStart(2, '0')}
          </h3>
        </div>

      </div>

      {/* Route List Heading */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-pale-sky-950">
            Recommended Routes
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Compare current traffic with suggested alternatives.
          </p>
        </div>

        <span className="rounded-lg border border-pale-sky-200 bg-pale-sky-50 px-3 py-2 text-xs font-semibold text-pale-sky-700">
          {routes.length} Suggestions
        </span>
      </div>

      {/* Route Cards */}
      <div className="space-y-4">

        {routes.map((route) => (
          <div
            key={route.id}
            className="rounded-xl border border-pale-sky-200 bg-white p-4 transition hover:border-pale-sky-400 hover:shadow-sm sm:p-5"
          >

            {/* Route Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-pale-sky-950">
                    {route.from}
                  </h4>

                  <ArrowRight size={16} className="text-pale-sky-500" />

                  <h4 className="font-bold text-pale-sky-950">
                    {route.to}
                  </h4>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${getTrafficStyle(route.status)}`}>
                    <span className={`h-2 w-2 rounded-full ${getTrafficDot(route.status)}`} />
                    {route.status}
                  </span>

                  <span className="flex items-center gap-1 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    <ShieldCheck size={13} />
                    Alternative Available
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-green-50 px-3 py-2 text-right">
                <p className="text-xs text-green-600">
                  Time Saved
                </p>
                <p className="mt-1 text-lg font-bold text-green-700">
                  {route.savedMinutes} min
                </p>
              </div>

            </div>

            {/* Travel Time Comparison */}
            <div className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

              <div className="rounded-xl border border-pale-sky-200 bg-pale-sky-50/70 p-4">
                <div className="flex items-center gap-2 text-slate-500">
                  <Clock size={16} />
                  <p className="text-xs font-medium">
                    Original Travel Time
                  </p>
                </div>

                <p className="mt-3 text-xl font-bold text-pale-sky-950">
                  {route.originalTime}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Current congested route
                </p>
              </div>

              <div className="rounded-xl border border-green-200 bg-green-50/60 p-4">
                <div className="flex items-center gap-2 text-green-700">
                  <Navigation size={16} />
                  <p className="text-xs font-medium">
                    Alternative Travel Time
                  </p>
                </div>

                <p className="mt-3 text-xl font-bold text-green-700">
                  {route.alternativeTime}
                </p>

                <p className="mt-1 text-xs text-green-600">
                  Recommended diversion
                </p>
              </div>

            </div>

            {/* Recommendation Button */}
            <button
              type="button"
              onClick={() =>
                setSelectedRoute(
                  selectedRoute === route.id ? null : route.id
                )
              }
              className="flex w-full items-center justify-between rounded-xl border border-pale-sky-200 bg-pale-sky-50 px-4 py-3 text-sm font-semibold text-pale-sky-700 transition hover:bg-pale-sky-100"
            >
              <span className="flex items-center gap-2">
                <Navigation size={17} />
                {selectedRoute === route.id
                  ? 'Hide Route Recommendation'
                  : 'View Route Recommendation'}
              </span>

              {selectedRoute === route.id
                ? <ChevronUp size={18} />
                : <ChevronDown size={18} />
              }
            </button>

            {/* Expanded Recommendation */}
            {selectedRoute === route.id && (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4 animate-fade-in">

                <div className="flex items-center gap-2">
                  <Zap size={18} className="text-blue-600" />
                  <h4 className="font-bold text-pale-sky-950">
                    Suggested Diversion
                  </h4>
                </div>

                <div className="mt-4 flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
                    <MapPin size={18} />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Recommended Road
                    </p>
                    <p className="mt-1 text-sm font-bold text-pale-sky-950">
                      {route.road}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {route.recommendation}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-blue-200 pt-3 text-xs text-blue-700">
                  <Timer size={15} />
                  Estimated saving: {route.savedMinutes} minutes
                </div>

              </div>
            )}

          </div>
        ))}

      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-slate-400">
        <Activity size={14} />
        IntelliTraffic AI · Route Intelligence · Sample recommendations
      </div>

      <p className="mt-2 text-center text-xs text-slate-400">
        Actual routes, traffic conditions and ETAs require live backend and mapping integration.
      </p>

    </section>
  )
}

export default RouteRecommendations
