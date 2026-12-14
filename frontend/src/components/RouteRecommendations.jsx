
import { useState } from 'react'
import { Route, MapPin, Clock, Navigation } from 'lucide-react'

function RouteRecommendations() {
  const [selectedRoute, setSelectedRoute] = useState(null)

  const routes = [
    {
      id: 1,
      from: 'MG Road',
      to: 'Edappally',
      originalTime: '35 minutes',
      alternativeTime: '22 minutes',
      status: 'Heavy Traffic',
      recommendation: 'Use Banerji Road as an alternative.',
    },
    {
      id: 2,
      from: 'Vyttila',
      to: 'Kaloor',
      originalTime: '28 minutes',
      alternativeTime: '18 minutes',
      status: 'Moderate Traffic',
      recommendation: 'Use Sahodaran Ayyappan Road.',
    },
    {
      id: 3,
      from: 'Palarivattom',
      to: 'Fort Kochi',
      originalTime: '40 minutes',
      alternativeTime: '30 minutes',
      status: 'Heavy Traffic',
      recommendation: 'Consider the alternative route through Thevara.',
    },
  ]

  return (
    <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-100 text-purple-600 p-3 rounded-lg">
          <Route size={25} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            AI Route Recommendations
          </h2>
          <p className="text-sm text-slate-500">
            Suggested alternative routes for congested roads
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {routes.map((route) => (
          <div
            key={route.id}
            className="border border-slate-200 rounded-xl p-5"
          >
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800">
                  {route.from} → {route.to}
                </h3>

                <p className="text-sm text-red-600 mt-2">
                  {route.status}
                </p>
              </div>

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs h-fit">
                Alternative available
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-5">
              <div className="bg-slate-50 p-3 rounded-lg">
                <p className="text-xs text-slate-500">
                  Original travel time
                </p>
                <p className="font-bold text-slate-800 mt-1">
                  {route.originalTime}
                </p>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-xs text-slate-500">
                  Alternative travel time
                </p>
                <p className="font-bold text-green-700 mt-1">
                  {route.alternativeTime}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedRoute(
                selectedRoute === route.id ? null : route.id
              )}
              className="mt-4 flex items-center gap-2 text-blue-600 font-semibold text-sm"
            >
              <Navigation size={17} />
              {selectedRoute === route.id
                ? 'Hide Recommendation'
                : 'View Recommendation'}
            </button>

            {selectedRoute === route.id && (
              <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-semibold text-slate-800">
                  Suggested Diversion
                </p>

                <p className="text-sm text-slate-600 mt-2">
                  {route.recommendation}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-400 mt-5">
        Demo recommendations only. Actual routes and ETAs will come from the backend.
      </p>
    </section>
  )
}

export default RouteRecommendations
