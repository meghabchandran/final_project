
import { useNavigate } from 'react-router-dom'
import {
  Route,
  Car,
  AlertTriangle,
  Siren,
  TrendingUp,
  MapPin,
  Clock,
  Radio,
  Video,
  BrainCircuit,
  Bell,
  ChevronRight,
} from 'lucide-react'

function AuthorityHome() {
  const navigate = useNavigate()

  const stats = [
    {
      title: 'Active Roads',
      value: '248',
      description: 'Roads being monitored',
      icon: Route,
      color: 'text-pale-sky-600',
      bg: 'bg-pale-sky-100',
    },
    {
      title: 'Free Flow',
      value: '156',
      description: 'Smooth traffic movement',
      icon: Car,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      title: 'Congestion',
      value: '67',
      description: 'Moderate and heavy traffic',
      icon: AlertTriangle,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      title: 'Emergencies',
      value: '08',
      description: 'Active emergency cases',
      icon: Siren,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
  ]

  const trafficOverview = [
    { name: 'Free Flow', value: 156, color: 'bg-green-500', text: 'text-green-700', bg: 'bg-green-50' },
    { name: 'Moderate Traffic', value: 42, color: 'bg-yellow-500', text: 'text-yellow-700', bg: 'bg-yellow-50' },
    { name: 'Heavy Traffic', value: 25, color: 'bg-orange-500', text: 'text-orange-700', bg: 'bg-orange-50' },
    { name: 'Gridlock', value: 25, color: 'bg-red-500', text: 'text-red-700', bg: 'bg-red-50' },
  ]

  const quickActions = [
    {
      title: 'Live Traffic Map',
      description: 'Monitor traffic across Kochi.',
      icon: MapPin,
      path: '/authority/traffic-map',
    },
    {
      title: 'Upload CCTV Video',
      description: 'Upload video for traffic analysis.',
      icon: Video,
      path: '/authority/cctv',
    },
    {
      title: 'Predict Traffic',
      description: 'Generate traffic predictions.',
      icon: BrainCircuit,
      path: '/authority/prediction',
    },
    {
      title: 'Manage Road Events',
      description: 'View and manage road incidents.',
      icon: AlertTriangle,
      path: '/authority/incidents',
    },
    {
      title: 'Emergency Tracking',
      description: 'Monitor emergency vehicles.',
      icon: Siren,
      path: '/authority/emergency-tracking',
    },
    {
      title: 'Broadcast Alert',
      description: 'Send alerts to road users.',
      icon: Bell,
      path: '/authority/alerts',
    },
  ]

  return (
    <div className="space-y-7 animate-fade-in">

      {/* Welcome */}
      <section>
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Monitoring system active
            </div>

            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-pale-sky-950">
              Welcome, Traffic Authority
            </h1>

            <p className="text-sm md:text-base text-pale-sky-600 mt-2">
              Monitor traffic conditions and manage emergency situations.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-pale-sky-500 bg-white border border-pale-sky-200 px-4 py-3 rounded-xl">
            <Radio size={17} className="text-green-600" />
            Network monitoring enabled
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="bg-white p-5 rounded-2xl border border-pale-sky-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-pale-sky-500">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold text-pale-sky-950 mt-3">
                    {stat.value}
                  </h2>
                </div>

                <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                  <Icon size={24} />
                </div>
              </div>

              <p className="text-xs text-pale-sky-400 mt-4">
                {stat.description}
              </p>
            </div>
          )
        })}
      </section>

      {/* Traffic Overview */}
      <section className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-bold text-pale-sky-950">
              Traffic Overview
            </h2>
            <p className="text-sm text-pale-sky-500 mt-1">
              Current road condition distribution
            </p>
          </div>

          <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center">
            <TrendingUp size={21} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {trafficOverview.map((item) => (
            <div
              key={item.name}
              className={`${item.bg} p-4 rounded-xl border border-white`}
            >
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                <p className={`text-sm font-semibold ${item.text}`}>
                  {item.name}
                </p>
              </div>

              <h3 className="text-2xl font-bold text-pale-sky-950 mt-3">
                {item.value}
              </h3>

              <p className="text-xs text-pale-sky-500 mt-1">
                Roads
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-pale-sky-950">
            Quick Actions
          </h2>
          <p className="text-sm text-pale-sky-500 mt-1">
            Open individual traffic management pages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
              <button
                key={action.title}
                onClick={() => navigate(action.path)}
                className="group text-left border border-pale-sky-200 rounded-xl p-5 hover:border-pale-sky-400 hover:bg-pale-sky-50 hover:shadow-md transition-all duration-200"
              >
                <div className="bg-pale-sky-100 text-pale-sky-700 w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:bg-pale-sky-700 group-hover:text-white transition">
                  <Icon size={22} />
                </div>

                <h3 className="font-bold text-sm text-pale-sky-950">
                  {action.title}
                </h3>

                <p className="text-xs text-pale-sky-500 mt-2 leading-relaxed">
                  {action.description}
                </p>

                <div className="flex items-center gap-1 text-xs font-semibold text-pale-sky-600 mt-4">
                  Open page
                  <ChevronRight size={14} />
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* System Information */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-pale-sky-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-pale-sky-950">
                Monitoring Location
              </h3>
              <p className="text-xs text-pale-sky-500 mt-1">
                Kochi, Kerala
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-pale-sky-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-pale-sky-950">
                System Status
              </h3>
              <p className="text-xs text-green-600 mt-1">
                Dashboard running with sample data
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default AuthorityHome
