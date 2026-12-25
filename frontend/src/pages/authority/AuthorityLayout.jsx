
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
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
  Route,
  Siren,
  ShieldCheck,
  ChevronRight,
  Radio,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', path: '/authority', icon: LayoutDashboard, end: true },
  { label: 'Live Traffic Map', path: '/authority/traffic-map', icon: Map },
  { label: 'CCTV Monitoring', path: '/authority/cctv', icon: Video },
  { label: 'Traffic Analytics', path: '/authority/analytics', icon: Activity },
  { label: 'Traffic Prediction', path: '/authority/prediction', icon: BrainCircuit },
  { label: 'Road Events', path: '/authority/incidents', icon: AlertTriangle },
  { label: 'Emergency Tracking', path: '/authority/emergency-tracking', icon: Siren },
  { label: 'Route Recommendations', path: '/authority/routes', icon: Route },
  { label: 'Broadcast Alerts', path: '/authority/alerts', icon: Bell },
]

function AuthorityLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-pale-sky-50 flex text-pale-sky-900">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 lg:w-72 bg-pale-sky-950 text-white min-h-screen flex-col sticky top-0 h-screen shrink-0">

        <div className="px-6 py-7 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-pale-sky-600 flex items-center justify-center shadow-lg">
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

        <div className="flex-1 px-4 py-7 overflow-y-auto">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-pale-sky-400 px-3 mb-4">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-pale-sky-700 text-white shadow-lg'
                        : 'text-pale-sky-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={19} />
                      {item.label}
                      {isActive && (
                        <ChevronRight size={16} className="ml-auto" />
                      )}
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          <div className="mt-10">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-pale-sky-400 px-3 mb-4">
              Account
            </p>

            <NavLink
              to="/authority/settings"
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-pale-sky-700 text-white'
                    : 'text-pale-sky-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Settings size={19} />
              Settings
            </NavLink>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-xl text-sm font-medium text-pale-sky-300 hover:bg-red-500/10 hover:text-red-300 transition"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </div>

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

      {/* Main Area */}
      <main className="flex-1 min-w-0">

        {/* Header */}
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
                onClick={() => navigate('/authority/traffic-map')}
                className="w-10 h-10 rounded-xl bg-pale-sky-50 text-pale-sky-700 hover:bg-pale-sky-100 flex items-center justify-center transition"
                title="Go to traffic map"
              >
                <Search size={19} />
              </button>

              <button
                onClick={() => navigate('/authority/alerts')}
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

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition ${
                      isActive
                        ? 'bg-pale-sky-600 text-white'
                        : 'text-pale-sky-300 hover:bg-white/10'
                    }`
                  }
                >
                  <Icon size={15} />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </div>

        {/* Individual page renders here */}
        <div className="p-4 md:p-7 lg:p-8">
          <Outlet />
        </div>

        <footer className="text-center text-xs text-pale-sky-400 py-5">
          IntelliTraffic AI · Traffic Intelligence System
        </footer>
      </main>
    </div>
  )
}

export default AuthorityLayout
