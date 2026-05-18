import { Routes, Route } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import StudentSearch from "./StudentSearch";
import TeacherWallet from "./TeacherWallet";
import TeacherProfileEdit from "./TeacherProfileEdit";
import { motion } from "framer-motion";
import { Coins, Unlock, Users, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";

const TeacherDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <div className="flex w-full">
        <DashboardSidebar role="teacher" />
        <main className="flex-1 p-6 lg:p-10 max-w-6xl">
          <Routes>
            <Route path="/" element={<TeacherOverview />} />
            <Route path="/search" element={<StudentSearch />} />
            <Route path="/wallet" element={<TeacherWallet />} />
            <Route path="/profile" element={<TeacherProfileEdit />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const TeacherOverview = () => {
  const [stats, setStats] = useState({
    coins_balance: 0,
    free_unlocks_used: 0,
    free_limit: 2,
  });

  useEffect(() => {
    api
      .get("/coins/balance")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  const statCards = [
    {
      label: "Coins Balance",
      value: stats.coins_balance,
      icon: <Coins className="text-amber-500" size={24} />,
      color: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Free Unlocks",
      value: `${stats.free_limit - stats.free_unlocks_used} Left`,
      icon: <Unlock className="text-primary-500" size={24} />,
      color: "text-primary-600 dark:text-primary-400",
    },
    {
      label: "Total Reach",
      value: "0",
      icon: <TrendingUp className="text-emerald-500" size={24} />,
      color: "text-emerald-600 dark:text-emerald-400",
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
          Teacher Dashboard
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Track your earnings, manage credits, and find students.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="bg-text-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6">
              {stat.icon}
            </div>
            <h3 className="text-slate-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest">
              {stat.label}
            </h3>
            <p className={`text-3xl font-black mt-2 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-primary-600 to-blue-700 rounded-[2.5rem] p-10 bg-text-white relative overflow-hidden shadow-xl shadow-primary-500/20">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-text-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">Find Your Next Student</h2>
            <p className="text-primary-100">
              Browse through hundreds of student requests and start teaching
              today.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-text-white text-primary-600 px-8 py-4 rounded-2xl font-bold hover:bg-primary-50 transition-colors shadow-lg"
          >
            Start Searching
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TeacherDashboard;
