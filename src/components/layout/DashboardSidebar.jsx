import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  User,
  Wallet,
  Search,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";

const DashboardSidebar = ({ role }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const studentLinks = [
    { name: "Overview", path: "/dashboard/student", icon: LayoutDashboard },
    { name: "My Profile", path: "/dashboard/student/profile", icon: User },
    // { name: 'Notifications', path: '/dashboard/student/notifications', icon: Bell },
  ];

  const teacherLinks = [
    { name: "Overview", path: "/dashboard/teacher", icon: LayoutDashboard },
    {
      name: "Search Students",
      path: "/dashboard/teacher/search",
      icon: Search,
    },
    { name: "My Wallet", path: "/dashboard/teacher/wallet", icon: Wallet },
    { name: "My Profile", path: "/dashboard/teacher/profile", icon: User },
  ];

  const links = role === "student" ? studentLinks : teacherLinks;

  return (
    <div className="w-72 bg-text-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 h-[calc(100vh-64px)] sticky top-16 hidden lg:flex flex-col p-6 transition-colors duration-300 ml-0">
      <div className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 ${
                isActive
                  ? "bg-primary-600 bg-text-white shadow-lg shadow-primary-500/20"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400"
              }`}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </div>
      <button
        onClick={logout}
        className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 mt-auto"
      >
        <LogOut size={20} />
        <span>Sign Out</span>
      </button>
    </div>
  );
};

export default DashboardSidebar;
