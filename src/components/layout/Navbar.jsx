import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { User, LogOut, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-text-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold text-primary-600 dark:text-primary-400"
            >
              TuitionFlow
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition"
            >
              Home
            </Link>
            <Link
              to="/tutors"
              className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition"
            >
              Find Tutors
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <div className="flex items-center space-x-6">
                <Link
                  to={
                    user.role === "student"
                      ? "/dashboard/student"
                      : "/dashboard/teacher"
                  }
                  className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition"
                >
                  <User size={20} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 font-medium transition"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 bg-text-white px-6 py-2.5 rounded-full font-medium hover:bg-primary-700 transition shadow-lg shadow-primary-200 dark:shadow-none"
                >
                  Join as Tutor
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 dark:text-slate-300"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-text-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-6 space-y-4 animate-in slide-in-from-top duration-300">
          <Link
            to="/"
            className="block text-slate-600 dark:text-slate-300 font-medium hover:text-primary-600 transition"
          >
            Home
          </Link>
          <Link
            to="/tutors"
            className="block text-slate-600 dark:text-slate-300 font-medium hover:text-primary-600 transition"
          >
            Find Tutors
          </Link>
          {user ? (
            <>
              <Link
                to={
                  user.role === "student"
                    ? "/dashboard/student"
                    : "/dashboard/teacher"
                }
                className="block text-slate-600 dark:text-slate-300 font-medium"
              >
                Dashboard
              </Link>
              <button
                onClick={logout}
                className="block text-red-600 dark:text-red-400 font-medium w-full text-left"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block text-slate-600 dark:text-slate-300 font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block text-primary-600 dark:text-primary-400 font-medium"
              >
                Join as Tutor
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
