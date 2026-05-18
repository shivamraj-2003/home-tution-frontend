import { Routes, Route } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import StudentProfileEdit from "./StudentProfileEdit";
import { motion } from "framer-motion";
import { User, FileText, CheckCircle, Clock } from "lucide-react";

const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <div className="flex w-full">
        <DashboardSidebar role="student" />
        <main className="flex-1 p-6 lg:p-10 max-w-6xl">
          <Routes>
            <Route path="/" element={<StudentOverview />} />
            <Route path="/profile" element={<StudentProfileEdit />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const StudentOverview = () => {
  const stats = [
    {
      label: "Profile Status",
      value: "Active",
      icon: <CheckCircle className="text-emerald-500" size={20} />,
      color: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Total Requests",
      value: "1",
      icon: <FileText className="text-blue-500" size={20} />,
      color: "text-slate-900 dark:bg-text-white",
    },
    {
      label: "Pending Reviews",
      value: "0",
      icon: <Clock className="text-amber-500" size={20} />,
      color: "text-slate-900 dark:bg-text-white",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-10"
    >
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:bg-text-white">
          Welcome, Student
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Manage your learning journey and profile settings here.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-text-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                {stat.icon}
              </div>
            </div>
            <h3 className="text-slate-500 dark:text-slate-400 font-semibold text-sm uppercase tracking-wider">
              {stat.label}
            </h3>
            <p className={`text-3xl font-black mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-text-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:bg-text-white mb-6">
          Recent Activity
        </h2>
        <div className="space-y-6">
          <div className="flex items-start space-x-4 pb-6 border-b border-slate-50 dark:border-slate-800">
            <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full flex items-center justify-center flex-shrink-0">
              <User size={18} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:bg-text-white">
                Profile Updated
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                You updated your subjects and preferences
              </p>
              <p className="text-slate-400 text-xs mt-1">2 hours ago</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StudentDashboard;
