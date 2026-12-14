
import {
  LayoutDashboard,
  Map,
  Video,
  BrainCircuit,
  AlertTriangle,
  Bell,
  Settings,
  LogOut,
  Search,
  Activity,
  Car,
  Route,
  Siren,
  MapPin,
  Clock,
  TrendingUp,
} from 'lucide-react'

import TrafficMap from '../../components/TrafficMap'
import CCTVUpload from '../../components/CCTVUpload'
import TrafficPrediction from '../../components/TrafficPrediction'
import RoadIncidents from '../../components/RoadIncidents'
import EmergencyTracking from '../../components/EmergencyTracking'
import RouteRecommendations from '../../components/RouteRecommendations'
import TrafficAnalytics from './TrafficAnalytics'
import BroadcastAlerts from './BroadcastAlerts'

function AuthorityDashboard() {
  const stats = [
    {
      title: 'Active Roads',
      value: '248',
      icon: Route,
      description: 'Roads being monitored',
    },
    {
      title: 'Free Flow',
      value: '156',
      icon: Car,
      description: 'Smooth traffic movement',
    },
    {
      title: 'Congestion',
      value: '67',
      icon: AlertTriangle,
      description: 'Moderate and heavy traffic',
    },
    {
      title: 'Emergencies',
      value: '08',
      icon: Siren,
      description: 'Active emergency cases',
    },
  ]

  const trafficOverview = [
    { name: 'Free Flow', value: 156, color: '#16a34a' },
    { name: 'Moderate Traffic', value: 42, color: '#eab308' },
    { name: 'Heavy Traffic', value: 25, color: '#ea580c' },
    { name: 'Gridlock', value: 25, color: '#dc2626' },
  ]

  const quickActions = [
    {
      title: 'Upload CCTV Video',
      description: 'Upload video for traffic analysis',
      icon: Video,
    },
    {
      title: 'Predict Traffic',
      description: 'Generate traffic predictions',
      icon: BrainCircuit,
    },
    {
      title: 'Manage Road Events',
      description: 'View and manage road incidents',
      icon: AlertTriangle,
    },
    {
      title: 'Broadcast Alert',
      description: 'Send alerts to road users',
      icon: Bell,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white min-h-screen p-5 hidden md:block">

        <div className="mb-10">
          <h1 className="text-2xl font-bold text-blue-400">
            IntelliTraffic AI
          </h1>

          <p className="text-xs text-slate-400 mt-1">
            Traffic Intelligence System
          </p>
        </div>

        <div className="mb-8">
          <p className="text-xs text-slate-400 uppercase mb-3">
            Main Menu
          </p>

          <nav className="space-y-2">

            <a
              href="#dashboard"
              className="flex items-center gap-3 p-3 rounded-lg bg-blue-600"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </a>

            <a
              href="#traffic-map"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <Map size={19} />
              Live Traffic Map
            </a>

            <a
              href="#cctv-upload"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <Video size={19} />
              CCTV Monitoring
            </a>

            <a
              href="#traffic-analytics"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <Activity size={19} />
              Traffic Analytics
            </a>

            <a
              href="#road-incidents"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <AlertTriangle size={19} />
              Road Events
            </a>

            <a
              href="#broadcast-alerts"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <Bell size={19} />
              Broadcast Alert
            </a>

          </nav>
        </div>

        <div>
          <p className="text-xs text-slate-400 uppercase mb-3">
            Account
          </p>

          <nav className="space-y-2">

            <a
              href="#settings"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <Settings size={19} />
              Settings
            </a>

            <a
              href="/login"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800"
            >
              <LogOut size={19} />
              Logout
            </a>

          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Topbar */}
        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Traffic Authority
            </h2>

            <p className="text-sm text-slate-500">
              Control Centre
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="text-slate-600">
              <Search size={21} />
            </button>

            <button className="relative text-slate-600">
              <Bell size={21} />
              <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
            </button>

            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              TA
            </div>

          </div>
        </header>

        <div className="p-6 space-y-6">

          {/* Welcome Section */}
          <section id="dashboard">

            <h1 className="text-2xl font-bold text-slate-800">
              Welcome, Traffic Authority
            </h1>

            <p className="text-slate-500 mt-1">
              Monitor traffic conditions and manage emergency situations.
            </p>

            <div className="flex items-center gap-2 text-sm text-green-600 mt-3">
              <Activity size={17} />
              Monitoring system active
            </div>

          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {stats.map((stat, index) => {
              const Icon = stat.icon

              return (
                <div
                  key={index}
                  className="bg-white p-5 rounded-xl shadow-sm border border-slate-200"
                >

                  <div className="flex justify-between items-center">

                    <div>
                      <p className="text-sm text-slate-500">
                        {stat.title}
                      </p>

                      <h2 className="text-3xl font-bold text-slate-800 mt-2">
                        {stat.value}
                      </h2>
                    </div>

                    <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                      <Icon size={25} />
                    </div>

                  </div>

                  <p className="text-xs text-slate-400 mt-3">
                    {stat.description}
                  </p>

                </div>
              )
            })}

          </section>

          {/* Traffic Overview */}
          <section
            id="traffic-overview"
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >

            <div className="flex justify-between items-center mb-5">

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Traffic Overview
                </h2>

                <p className="text-sm text-slate-500">
                  Current road condition distribution
                </p>
              </div>

              <TrendingUp className="text-blue-600" />

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {trafficOverview.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-slate-50"
                >

                  <div className="flex items-center gap-2">

                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></span>

                    <p className="text-sm text-slate-600">
                      {item.name}
                    </p>

                  </div>

                  <h3 className="text-2xl font-bold text-slate-800 mt-2">
                    {item.value}
                  </h3>

                  <p className="text-xs text-slate-400">
                    Roads
                  </p>

                </div>
              ))}

            </div>
          </section>

          {/* Traffic Analytics */}
          <section id="traffic-analytics">
            <TrafficAnalytics />
          </section>

          {/* Live Traffic Map */}
          <section
            id="traffic-map"
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">

              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Live Traffic Monitoring
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  View traffic conditions across different locations.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-green-600">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Map available
              </div>

            </div>

            <TrafficMap />

            <div className="flex flex-wrap gap-5 mt-4 text-sm text-slate-600">

              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Free Flow
              </span>

              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                Moderate
              </span>

              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                Heavy Traffic
              </span>

            </div>
          </section>

          {/* CCTV Video Upload */}
          <section id="cctv-upload">
            <CCTVUpload />
          </section>

          {/* AI Traffic Prediction */}
          <section id="traffic-prediction">
            <TrafficPrediction />
          </section>

          {/* Road Incident Management */}
          <section id="road-incidents">
            <RoadIncidents />
          </section>

          {/* Broadcast Alerts */}
          <section id="broadcast-alerts">
            <BroadcastAlerts />
          </section>

          {/* Emergency Vehicle Tracking */}
          <section id="emergency-tracking">
            <EmergencyTracking />
          </section>

          {/* AI Route Recommendations */}
          <section id="route-recommendations">
            <RouteRecommendations />
          </section>

          {/* Quick Actions */}
          <section
            id="quick-actions"
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >

            <h2 className="text-lg font-bold text-slate-800 mb-5">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

              {quickActions.map((action, index) => {
                const Icon = action.icon

                return (
                  <button
                    key={index}
                    className="text-left border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:bg-blue-50 transition"
                  >

                    <div className="bg-blue-100 text-blue-600 w-11 h-11 rounded-lg flex items-center justify-center mb-4">
                      <Icon size={23} />
                    </div>

                    <h3 className="font-semibold text-slate-800">
                      {action.title}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                      {action.description}
                    </p>

                  </button>
                )
              })}

            </div>
          </section>

          {/* System Information */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">

              <div className="flex items-center gap-3">
                <MapPin className="text-blue-600" />

                <h3 className="font-bold text-slate-800">
                  Monitoring Location
                </h3>
              </div>

              <p className="text-sm text-slate-500 mt-3">
                Kochi, Kerala
              </p>

            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">

              <div className="flex items-center gap-3">
                <Clock className="text-blue-600" />

                <h3 className="font-bold text-slate-800">
                  System Status
                </h3>
              </div>

              <p className="text-sm text-green-600 mt-3">
                Dashboard running with sample data
              </p>

            </div>

          </section>

        </div>
      </main>
    </div>
  )
}

export default AuthorityDashboard
