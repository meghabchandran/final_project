
import { useState } from 'react'
import {
  Activity,
  Car,
  TrendingUp,
  AlertTriangle,
  MapPin,
  Clock,
  CalendarDays,
  BarChart3,
} from 'lucide-react'

const trafficData = [
  { location: 'MG Road', vehicles: 520, condition: 'Heavy', percentage: 90 },
  { location: 'Edappally', vehicles: 380, condition: 'Moderate', percentage: 70 },
  { location: 'Vyttila', vehicles: 450, condition: 'Heavy', percentage: 82 },
  { location: 'Kaloor', vehicles: 120, condition: 'Free Flow', percentage: 25 },
  { location: 'Palarivattom', vehicles: 280, condition: 'Moderate', percentage: 55 },
]

function TrafficAnalytics() {
  const [period, setPeriod] = useState('Today')

  const stats = [
    {
      title: 'Total Vehicles',
      value: '12,480',
      subtitle: 'Vehicles monitored',
      icon: Car,
      color: 'text-pale-sky-700',
      bg: 'bg-pale-sky-100',
    },
    {
      title: 'Free Flow',
      value: '156',
      subtitle: 'Roads with smooth traffic',
      icon: Activity,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      title: 'Congested Roads',
      value: '67',
      subtitle: 'Moderate and heavy traffic',
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      title: 'Peak Traffic',
      value: '09:00 AM',
      subtitle: 'Highest traffic period',
      icon: TrendingUp,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
  ]

  const distribution = [
    { name: 'Free Flow', count: 156, color: 'bg-green-500', text: 'text-green-700' },
    { name: 'Moderate Traffic', count: 42, color: 'bg-yellow-500', text: 'text-yellow-700' },
    { name: 'Heavy Traffic', count: 25, color: 'bg-orange-500', text: 'text-orange-700' },
    { name: 'Gridlock', count: 25, color: 'bg-red-500', text: 'text-red-700' },
  ]

  const getConditionStyle = (condition) => {
    if (condition === 'Heavy') return 'bg-red-50 text-red-700 border-red-100'
    if (condition === 'Moderate') return 'bg-yellow-50 text-yellow-700 border-yellow-100'
    return 'bg-green-50 text-green-700 border-green-100'
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

        <div>
          <div className="flex items-center gap-2 text-pale-sky-500 text-xs font-semibold uppercase tracking-wider mb-2">
            <BarChart3 size={15} />
            Traffic Intelligence / Analytics
          </div>

          <h2 className="text-2xl font-bold text-pale-sky-950">
            Traffic Analytics
          </h2>

          <p className="text-sm text-pale-sky-500 mt-1">
            Analyze traffic conditions and road performance across Kochi.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-pale-sky-200 rounded-xl px-3 py-2 text-xs font-medium text-pale-sky-600 w-fit">
          <CalendarDays size={16} />
          Analytics Period
        </div>
      </div>

      {/* Period Filter */}
      <div className="flex flex-wrap gap-2">
        {['Today', 'This Week', 'This Month'].map((item) => (
          <button
            key={item}
            onClick={() => setPeriod(item)}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
              period === item
                ? 'bg-pale-sky-800 text-white shadow-md shadow-pale-sky-900/10'
                : 'bg-white border border-pale-sky-200 text-pale-sky-600 hover:bg-pale-sky-100'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl border border-pale-sky-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-pale-sky-500">
                  {stat.title}
                </p>

                <div className={`${stat.bg} ${stat.color} w-11 h-11 rounded-xl flex items-center justify-center`}>
                  <Icon size={21} />
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-pale-sky-950">
                {stat.value}
              </h3>

              <p className="text-xs text-pale-sky-400 mt-2">
                {stat.subtitle}
              </p>
            </div>
          )
        })}
      </div>

      {/* Traffic Distribution */}
      <section className="bg-white rounded-2xl border border-pale-sky-200 p-5 md:p-6 shadow-sm">

        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pale-sky-100 text-pale-sky-700 rounded-xl flex items-center justify-center">
              <Activity size={20} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-pale-sky-950">
                Traffic Condition Distribution
              </h3>
              <p className="text-xs text-pale-sky-500 mt-1">
                Current distribution of monitored roads
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {distribution.map((item) => (
            <div key={item.name}>

              <div className="flex justify-between items-center mb-2 gap-3">
                <span className={`text-sm font-semibold ${item.text}`}>
                  {item.name}
                </span>

                <span className="text-sm font-bold text-pale-sky-800 whitespace-nowrap">
                  {item.count} roads
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-pale-sky-100">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-500`}
                  style={{ width: `${(item.count / 248) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Analytics */}
      <section className="bg-white rounded-2xl border border-pale-sky-200 p-5 md:p-6 shadow-sm">

        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pale-sky-100 text-pale-sky-700 rounded-xl flex items-center justify-center">
              <MapPin size={20} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-pale-sky-950">
                Location-wise Traffic Analysis
              </h3>
              <p className="text-xs text-pale-sky-500 mt-1">
                Traffic density across important Kochi locations
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">

            <thead>
              <tr className="bg-pale-sky-50 text-xs uppercase tracking-wider text-pale-sky-500">
                <th className="px-4 py-4 rounded-l-xl font-semibold">Location</th>
                <th className="px-4 py-4 font-semibold">Vehicles</th>
                <th className="px-4 py-4 font-semibold">Traffic Level</th>
                <th className="px-4 py-4 rounded-r-xl font-semibold">Density</th>
              </tr>
            </thead>

            <tbody>
              {trafficData.map((item) => (
                <tr
                  key={item.location}
                  className="border-b border-pale-sky-100 last:border-0 hover:bg-pale-sky-50/70 transition"
                >
                  <td className="px-4 py-4 font-semibold text-sm text-pale-sky-900">
                    <span className="flex items-center gap-2">
                      <MapPin size={16} className="text-pale-sky-500" />
                      {item.location}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-pale-sky-700">
                    {item.vehicles.toLocaleString()}
                  </td>

                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getConditionStyle(item.condition)}`}>
                      {item.condition}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-pale-sky-100">
                        <div
                          className="h-full rounded-full bg-pale-sky-600"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>

                      <span className="text-xs font-semibold text-pale-sky-600">
                        {item.percentage}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </section>

      {/* Peak Traffic */}
      <section className="bg-white rounded-2xl border border-pale-sky-200 p-5 md:p-6 shadow-sm">

        <div className="mb-5">
          <h3 className="text-lg font-bold text-pale-sky-950">
            Peak Traffic Information
          </h3>
          <p className="text-xs text-pale-sky-500 mt-1">
            Common peak traffic periods
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          <div className="rounded-xl bg-pale-sky-50 border border-pale-sky-100 p-5">
            <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center mb-4">
              <Clock size={21} />
            </div>

            <p className="text-sm font-medium text-pale-sky-500">
              Morning Peak
            </p>

            <h4 className="mt-2 text-xl md:text-2xl font-bold text-pale-sky-900">
              08:00 AM – 10:00 AM
            </h4>
          </div>

          <div className="rounded-xl bg-pale-sky-50 border border-pale-sky-100 p-5">
            <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center mb-4">
              <Clock size={21} />
            </div>

            <p className="text-sm font-medium text-pale-sky-500">
              Evening Peak
            </p>

            <h4 className="mt-2 text-xl md:text-2xl font-bold text-pale-sky-900">
              05:00 PM – 07:00 PM
            </h4>
          </div>

        </div>
      </section>

      <p className="text-center text-xs text-pale-sky-400 py-2">
        IntelliTraffic AI · Traffic Analytics · Demo data
      </p>

    </div>
  )
}

export default TrafficAnalytics
