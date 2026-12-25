
import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Navigation,
  MapPin,
  AlertTriangle,
  ShieldCheck,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  User,
} from "lucide-react";

function CitizenLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const navigationItems = [
    {
      name: "Dashboard",
      id: "top",
      icon: LayoutDashboard,
    },
    {
      name: "Plan Journey",
      id: "journey",
      icon: Navigation,
    },
    {
      name: "Traffic Conditions",
      id: "traffic",
      icon: MapPin,
    },
    {
      name: "Report Incident",
      id: "report",
      icon: AlertTriangle,
    },
  ];

  const handleNavigation = (id) => {
    setMobileOpen(false);

    if (id === "top") {
      window.history.replaceState(null, "", "/citizen/dashboard");
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    window.history.replaceState(
      null,
      "",
      `/citizen/dashboard#${id}`
    );

    setTimeout(() => {
      const section = document.getElementById(id);

      section?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 z-50
          w-64 bg-[#061A40] text-white
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          ${desktopOpen ? "lg:translate-x-0" : "lg:-translate-x-full"}
        `}
      >

        {/* Sidebar Header */}
        <div className="h-20 shrink-0 px-5 flex items-center justify-between border-b border-white/10">

          <div className="flex items-center gap-3">
            <div className="bg-[#006DAA] p-2.5 rounded-xl">
              <ShieldCheck size={24} />
            </div>

            <div>
              <h1 className="font-bold text-lg">
                IntelliTraffic
              </h1>
              <p className="text-xs text-blue-200">
                Citizen Portal
              </p>
            </div>
          </div>

          {/* Close Sidebar */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setDesktopOpen(false);
            }}
            className="p-2 rounded-lg text-blue-200 hover:text-white hover:bg-white/10"
            title="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">

          <p className="text-xs font-semibold text-blue-300 uppercase tracking-wider px-3 mb-4">
            Citizen Menu
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                className="
                  w-full flex items-center gap-3 px-3 py-3
                  rounded-xl text-left
                  text-blue-100
                  hover:bg-[#006DAA] hover:text-white
                  transition duration-200
                "
              >
                <Icon size={20} className="shrink-0" />

                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Citizen Profile */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#006DAA] flex items-center justify-center shrink-0">
              <User size={20} />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Citizen
              </p>
              <p className="text-xs text-blue-200">
                Public User
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div
        className={`
          min-h-screen flex flex-col
          transition-[margin] duration-300 ease-in-out
          ${desktopOpen ? "lg:ml-64" : "lg:ml-0"}
        `}
      >

        {/* Header */}
        <header className="h-20 shrink-0 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-30 flex items-center justify-between px-5 md:px-8">

          <div className="flex items-center gap-4">

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700"
              title="Open menu"
            >
              <Menu size={23} />
            </button>

            {/* Desktop Open / Close Button */}
            <button
              type="button"
              onClick={() => setDesktopOpen((prev) => !prev)}
              className="hidden lg:flex p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition"
              title={desktopOpen ? "Close sidebar" : "Open sidebar"}
            >
              {desktopOpen ? (
                <PanelLeftClose size={22} />
              ) : (
                <PanelLeftOpen size={22} />
              )}
            </button>

            <div>
              <h2 className="font-bold text-slate-800 text-lg">
                Citizen Dashboard
              </h2>

              <p className="text-xs text-slate-500 hidden sm:block">
                AI-Powered Emergency Mobility & Traffic Intelligence
              </p>
            </div>
          </div>

          <div className="hidden sm:block bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-semibold">
            Public Citizen
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 min-w-0 p-5 md:p-8">
          <div id="top">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-400 py-5 px-4">
          IntelliTraffic AI | AI-Powered Emergency Mobility & Traffic Intelligence
        </footer>
      </div>
    </div>
  );
}

export default CitizenLayout;
