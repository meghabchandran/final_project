import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Map, Video, BrainCircuit, AlertTriangle, Bell, Settings,
  LogOut, Activity, Route, Siren, ShieldCheck,
} from 'lucide-react'
import api, { initializeCSRF } from '../../api/axiosClient'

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
  { label: 'Settings', path: '/authority/settings', icon: Settings },
]

const linkStyle = ({ isActive }) =>
  `flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition ${
    isActive ? 'bg-pale-sky-700 text-white' : 'text-pale-sky-300 hover:bg-white/10 hover:text-white'
  }`

const links = navigation.map(({ label, path, icon: Icon, end }) => (
  <NavLink key={path} to={path} end={end} className={linkStyle}>
    <Icon size={18} />
    {label}
  </NavLink>
))

function AuthorityLayout() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await initializeCSRF()
      await api.post('/api/accounts/logout/')
      navigate('/login', { replace: true })
    } catch (err) {
      console.error('Logout error:', err)
      window.alert('Logout failed. Please check that the backend is running and try again.')
    }
  }

  return (
    <div className="min-h-screen bg-pale-sky-50 flex text-pale-sky-900">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col sticky top-0 h-screen bg-pale-sky-950 text-white">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <div className="rounded-xl bg-pale-sky-600 p-2.5">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-lg font-bold">IntelliTraffic</p>
            <p className="text-xs text-pale-sky-300">AI Mobility Intelligence</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">{links}</nav>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-pale-sky-200 bg-white px-5 py-4 md:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-pale-sky-500">
              Traffic Authority
            </p>
            <h2 className="text-lg font-bold md:text-xl">Traffic Control Centre</h2>
          </div>

          <div className="flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => navigate('/change-password')} className="soft-button text-sm">
              Change password
            </button>
            <button type="button" onClick={handleLogout} className="soft-button text-sm">
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </header>

        {/* Mobile navigation */}
        <nav className="flex gap-2 overflow-x-auto bg-pale-sky-950 p-3 md:hidden">{links}</nav>

        <div className="p-4 md:p-7 lg:p-8">
          <Outlet />
        </div>

        <footer className="py-5 text-center text-xs text-pale-sky-400">
          IntelliTraffic AI · Traffic Intelligence System
        </footer>
      </main>
    </div>
  )
}

export default AuthorityLayout