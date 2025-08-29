import { useState } from "react";
import { useLocation, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  CheckSquare,
  Users,
  Bell,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  Calendar,
  LogOut,
  Settings
} from "lucide-react";

const navigationItems = [
  { title: "Dashboard", href: "/", icon: LayoutDashboard },
  { title: "Trainer Profile", href: "/profile", icon: User },
  { title: "Task Management", href: "/tasks", icon: CheckSquare },
  { title: "Batch Management", href: "/batches", icon: Users },
  { title: "Attendance", href: "/attendance", icon: CalendarCheck },
  { title: "Meetings", href: "/meetings", icon: Calendar },
  { title: "Notifications", href: "/notifications", icon: Bell },
];

const TrainerSidebar = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`h-screen border-r border-gray-200 transition-all duration-300 flex flex-col relative ${
        isCollapsed ? "w-16" : "w-64"
      }`}
      style={{
        backgroundImage: "linear-gradient(to top, #4fb576 0%, #44c489 30%, #28a9ae 46%, #28a2b7 59%, #4c7788 71%, #6c4f63 86%, #432c39 100%)"
      }}
    >
      {/* Toggle Button */}
      <div className="absolute top-4 -right-3 z-20">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100 transition-colors"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-700" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-700" />
          )}
        </button>
      </div>

      {/* Sidebar Header */}
      <div className={`flex items-center ${isCollapsed ? "justify-center p-4" : "justify-start p-6"} mb-2`}>
        {!isCollapsed && (
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-white mt-3 ml-7">Trainer Panel</h1>
            {/* <p className="text-xs text-white/80 mt-1">Management System</p> */}
          </div>
        )}
        {isCollapsed && (
          <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
            <LayoutDashboard className="h-5 w-5 text-white" />
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={`flex items-center ${
                    isCollapsed ? "justify-center" : "justify-start"
                  } gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? "bg-white/20 text-white shadow-inner"
                        : "text-white/90 hover:bg-white/15 hover:shadow-sm"
                    }`}
                  title={isCollapsed ? item.title : undefined}
                >
                  <item.icon
                    className={`h-5 w-5 ${
                      isActive ? "text-white" : "text-white/90"
                    }`}
                  />
                  {!isCollapsed && <span className="truncate">{item.title}</span>}
                  {isActive && !isCollapsed && (
                    <div className="ml-auto h-2 w-2 rounded-full bg-white"></div>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile & Settings */}
      <div className={`p-4 border-t border-white/20 ${isCollapsed ? "flex justify-center" : ""}`}>
        {/* {!isCollapsed ? (
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-white font-semibold">TJ</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Trainer Johnson</p>
              <p className="text-xs text-white/70 truncate">trainer@example.com</p>
            </div>
          </div>
        ) : (
          <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-semibold text-sm">TJ</span>
          </div>
        )} */}
        
        <div className="space-y-1">
          {/* <button className={`flex items-center ${isCollapsed ? "justify-center" : "justify-start"} w-full gap-3 px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/15 transition-colors`}>
            <Settings className="h-4 w-4" />
            {!isCollapsed && <span>Settings</span>}
          </button> */}
          <button className={`flex items-center ${isCollapsed ? "justify-center" : "justify-start"} w-full gap-3 px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/15 transition-colors`}>
            <LogOut className="h-4 w-4" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-white/20">
          <p className="text-xs text-white/70 text-center">SOFTWARE SOLUTIONS</p>
        </div>
      )}
    </aside>
  );
};

export default TrainerSidebar;