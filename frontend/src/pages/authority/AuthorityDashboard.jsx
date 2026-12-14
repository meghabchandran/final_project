
import { useState } from 'react'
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
  ShieldCheck,
  ChevronRight,
  Radio,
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
  const [activeSection, setActiveSection] = useState('dashboard')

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

  const navigation = [
    { label: 'Dashboard', id: 'dashboard', icon: LayoutDashboard },
    { label: 'Live Traffic Map', id: 'traffic-map', icon: Map },
    { label: 'CCTV Monitoring', id: 'cctv-upload', icon: Video },
    { label: 'Traffic Analytics', id: 'traffic-analytics', icon: Activity },
    { label: 'Road Events', id: 'road-incidents', icon: AlertTriangle },
    { label: 'Broadcast Alert', id: 'broadcast-alerts', icon: Bell },
  ]

  const quickActions = [
    {
      title: 'Upload CCTV Video',
      description: 'Upload video for traffic analysis',
      icon: Video,
      section: 'cctv-upload',
    },
    {
      title: 'Predict Traffic',
      description: 'Generate traffic predictions',
      icon: BrainCircuit,
      section: 'traffic-prediction',
    },
    {
      title: 'Manage Road Events',
      description: 'View and manage road incidents',
      icon: AlertTriangle,
      section: 'road-incidents',
    },
    {
      title: 'Broadcast Alert',
      description: 'Send alerts to road users',
      icon: Bell,
      section: 'broadcast-alerts',
    },
  ]

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId)

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const handleQuickAction = (sectionId) => {
    handleNavigation(sectionId)
  }

  return (
    <div className="min-h-screen bg-pale-sky-50 flex text-pale-sky-900">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 lg:w-72 bg-pale-sky-950 text-white min-h-screen flex-col sticky top-0 h-screen shrink-0">

        {/* Brand */}
        <div className="px-6 py-7 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-pale-sky-600 flex items-center justify-center shadow-lg shadow-black/20">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                IntelliTraffic
              </h1>
              <p className="text-xs text-pale-sky-300">
                AI Mobility Intelligence
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7 overflow-y-auto">

          <p className="text-[10px] font-bold uppercase tracking-[2px] text-pale-sky-400 px-3 mb-4">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-pale-sky-700 text-white shadow-lg shadow-black/10'
                      : 'text-pale-sky-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.label}

                  {active && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="mt-10">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-pale-sky-400 px-3 mb-4">
              Account
            </p>

            <button
              onClick={() => handleNavigation('settings')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                activeSection === 'settings'
                  ? 'bg-pale-sky-700 text-white'
                  : 'text-pale-sky-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Settings size={19} />
              Settings
            </button>

            <a
              href="/login"
              className="flex items-center gap-3 px-4 py-3 mt-2 rounded-xl text-sm font-medium text-pale-sky-300 hover:bg-red-500/10 hover:text-red-300 transition"
            >
              <LogOut size={19} />
              Logout
            </a>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 text-green-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              SYSTEM OPERATIONAL
            </div>
            <p className="text-xs text-pale-sky-400 mt-2">
              Traffic monitoring dashboard
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Header */}
        <header className="bg-white border-b border-pale-sky-200 px-5 md:px-8 py-4 sticky top-0 z-30">

          <div className="flex justify-between items-center">

            <div>
              <p className="text-xs font-semibold text-pale-sky-500 uppercase tracking-wider">
                IntelliTraffic AI / Authority
              </p>
              <h2 className="text-lg md:text-xl font-bold text-pale-sky-900 mt-1">
                Traffic Control Centre
              </h2>
            </div>

            <div className="flex items-center gap-3 md:gap-5">

              <button
                onClick={() => handleNavigation('traffic-map')}
                className="w-10 h-10 rounded-xl bg-pale-sky-50 text-pale-sky-700 hover:bg-pale-sky-100 flex items-center justify-center transition"
                title="Go to traffic map"
              >
                <Search size={19} />
              </button>

              <button
                onClick={() => handleNavigation('broadcast-alerts')}
                className="relative w-10 h-10 rounded-xl bg-pale-sky-50 text-pale-sky-700 hover:bg-pale-sky-100 flex items-center justify-center transition"
                title="Go to alerts"
              >
                <Bell size={19} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 border-2 border-white" />
              </button>

              <div className="flex items-center gap-2 md:gap-3 pl-3 border-l border-pale-sky-200">
                <div className="w-10 h-10 rounded-xl bg-pale-sky-800 text-white flex items-center justify-center font-bold text-sm">
                  TA
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-pale-sky-900">
                    Authority
                  </p>
                  <p className="text-xs text-pale-sky-500">
                    Administrator
                  </p>
                </div>
              </div>

            </div>
          </div>
        </header>

        {/* Mobile Navigation */}
        <div className="md:hidden bg-pale-sky-950 px-3 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = activeSection === item.id

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition ${
                    active
                      ? 'bg-pale-sky-600 text-white'
                      : 'text-pale-sky-300 hover:bg-white/10'
                  }`}
                >
                  <Icon size={15} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="p-4 md:p-7 lg:p-8 space-y-7">

          {/* Welcome Section */}
          <section id="dashboard" className="scroll-mt-28">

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
          <section
            id="traffic-overview"
            className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm scroll-mt-28"
          >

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

          {/* Traffic Analytics */}
          <section id="traffic-analytics" className="scroll-mt-28">
            <TrafficAnalytics />
          </section>

          {/* Live Traffic Map */}
          <section
            id="traffic-map"
            className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm scroll-mt-28"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">

              <div>
                <h2 className="text-lg font-bold text-pale-sky-950">
                  Live Traffic Monitoring
                </h2>
                <p className="text-sm text-pale-sky-500 mt-1">
                  View traffic conditions across different locations.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 px-3 py-2 rounded-lg w-fit">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Map available
              </div>
            </div>

            <TrafficMap />

            <div className="flex flex-wrap gap-5 mt-5 text-xs text-pale-sky-600">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-green-500" />
                Free Flow
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                Moderate
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                Heavy Traffic
              </span>
            </div>
          </section>

          {/* CCTV Video Upload */}
          <section id="cctv-upload" className="scroll-mt-28">
            <CCTVUpload />
          </section>

          {/* AI Traffic Prediction */}
          <section id="traffic-prediction" className="scroll-mt-28">
            <TrafficPrediction />
          </section>

          {/* Road Incident Management */}
          <section id="road-incidents" className="scroll-mt-28">
            <RoadIncidents />
          </section>

          {/* Broadcast Alerts */}
          <section id="broadcast-alerts" className="scroll-mt-28">
            <BroadcastAlerts />
          </section>

          {/* Emergency Vehicle Tracking */}
          <section id="emergency-tracking" className="scroll-mt-28">
            <EmergencyTracking />
          </section>

          {/* AI Route Recommendations */}
          <section id="route-recommendations" className="scroll-mt-28">
            <RouteRecommendations />
          </section>

          {/* Quick Actions */}
          <section
            id="quick-actions"
            className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm scroll-mt-28"
          >
            <div className="mb-6">
              <h2 className="text-lg font-bold text-pale-sky-950">
                Quick Actions
              </h2>
              <p className="text-sm text-pale-sky-500 mt-1">
                Access important traffic management tools.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon

                return (
                  <button
                    key={action.title}
                    onClick={() => handleQuickAction(action.section)}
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
                      Open section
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

          {/* Settings */}
          <section
            id="settings"
            className="bg-white p-5 md:p-6 rounded-2xl border border-pale-sky-200 shadow-sm scroll-mt-28"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pale-sky-100 text-pale-sky-700 flex items-center justify-center">
                <Settings size={20} />
              </div>
              <div>
                <h2 className="font-bold text-pale-sky-950">
                  Settings
                </h2>
                <p className="text-sm text-pale-sky-500 mt-1">
                  Authority dashboard settings will be available here.
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-xs text-pale-sky-400 py-3">
            IntelliTraffic AI · Traffic Intelligence System
          </footer>

        </div>
      </main>
    </div>
  )
}

export default AuthorityDashboard
