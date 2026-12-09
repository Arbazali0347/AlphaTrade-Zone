import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Images,
  MapPin,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAdmin } from "../Context/useAdmin";

const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarPath, setSidebarPath] = useState(null);
  const sidebarOpen = sidebarPath === location.pathname;
  const { logout } = useAdmin();

  const menuItems = [
    {
      name: "Overview",
      path: "/dashboard",
      icon: <LayoutDashboard size={19} />,
    },
    {
      name: "Gallery",
      path: "/dashboard/gallery",
      icon: <Images size={19} />,
    },
    {
      name: "Branches",
      path: "/dashboard/branches",
      icon: <MapPin size={19} />,
    },
  ];

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-[#070B14] text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B1222] border-r border-white/[0.08] transform transition-transform duration-300 ease-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center justify-between px-6 border-b border-white/[0.06]">
            <span
              className="text-lg font-semibold bg-gradient-to-r from-[#93C5FD] to-[#60A5FA] bg-clip-text text-transparent cursor-pointer tracking-tight"
              onClick={() => navigate("/dashboard")}
            >
              Trade Alpha Zone
            </span>
            <button
              onClick={() => setSidebarPath(null)}
              className="md:hidden p-1.5 text-gray-500 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex-1 px-3.5 py-6 space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm ${
                    isActive
                      ? "bg-[#93C5FD] text-[#070B14] font-semibold shadow-[0_0_20px_rgba(147,197,253,0.2)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-3.5 border-t border-white/[0.06]">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-400/80 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors text-sm cursor-pointer"
            >
              <LogOut size={19} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 flex items-center justify-between px-5 bg-[#070B14]/95 backdrop-blur border-b border-white/[0.06] md:hidden">
          <span className="font-semibold text-[15px]">Dashboard</span>
          <button
            onClick={() => setSidebarPath(location.pathname)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            <Menu size={20} />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-5 sm:p-6 scrollbar-thin scrollbar-thumb-gray-800">
          {children || <Outlet />}
        </main>
      </div>

      {/* Mobile Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity duration-300 ${
          sidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarPath(null)}
      />
    </div>
  );
};

export default DashboardLayout;