import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Navigation, MapPin, AlertTriangle, ShieldCheck, Menu, X, LogOut } from "lucide-react";

const items = [
  { name: "Dashboard", id: "top", icon: LayoutDashboard },
  { name: "Plan Journey", id: "journey", icon: Navigation },
  { name: "Traffic Conditions", id: "traffic", icon: MapPin },
  { name: "Report Incident", id: "report", icon: AlertTriangle },
];

function CitizenLayout() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [active, setActive] = useState("top");

  const goTo = (id) => {
    setActive(id);
    setMobileOpen(false);
    if (id === "report") window.dispatchEvent(new Event("open-report"));
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleSidebar = () => {
    if (window.innerWidth >= 1024) setDesktopOpen((open) => !open);
    else setMobileOpen((open) => !open);
  };

  return (
    <div className="min-h-screen bg-pale-sky-50">
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-pale-sky-950 text-white transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${desktopOpen ? "lg:translate-x-0" : "lg:-translate-x-full"}`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-pale-sky-600 p-2.5">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-lg font-bold">IntelliTraffic</p>
              <p className="text-xs text-pale-sky-300">Citizen Portal</p>
            </div>
          </div>
          <button type="button" onClick={toggleSidebar} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close sidebar">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-6">
          {items.map(({ name, id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                active === id ? "bg-pale-sky-700 text-white" : "text-pale-sky-300 hover:bg-white/10"
              }`}
            >
              <Icon size={20} /> {name}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => navigate("/change-password")}
          className="mx-4 rounded-xl px-4 py-3 text-left text-sm text-pale-sky-300 hover:bg-white/10"
        >
          Change password
        </button>

        <button
          type="button"
          onClick={() => navigate("/login", { replace: true })}
          className="m-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-300 hover:bg-red-500/10"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <div className={`flex min-h-screen flex-col transition-[margin] duration-300 ${desktopOpen ? "lg:ml-64" : ""}`}>
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-pale-sky-100 bg-white px-5 md:px-8">
          <div className="flex items-center gap-4">
            <button type="button" onClick={toggleSidebar} className="rounded-lg p-2 hover:bg-pale-sky-50" aria-label="Toggle sidebar">
              <Menu size={23} />
            </button>
            <div>
              <h2 className="text-lg font-bold text-pale-sky-900">Citizen Dashboard</h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                AI-Powered Emergency Mobility & Traffic Intelligence
              </p>
            </div>
          </div>
          <span className="hidden rounded-lg bg-pale-sky-50 px-4 py-2 text-sm font-semibold text-pale-sky-700 sm:block">
            Public Citizen
          </span>
        </header>

        <main id="top" className="min-w-0 flex-1 scroll-mt-24 p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="px-4 py-5 text-center text-xs text-slate-400">
          IntelliTraffic AI | AI-Powered Emergency Mobility & Traffic Intelligence
        </footer>
      </div>
    </div>
  );
}

export default CitizenLayout;