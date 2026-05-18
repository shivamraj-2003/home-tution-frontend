import { Routes, Route, Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { Users, CreditCard, BarChart, Settings, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <div className="flex max-w-7xl mx-auto">
        <div className="w-64 bg-text-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-64px)] sticky top-16 hidden md:flex flex-col p-6 transition-colors duration-300">
          <div className="flex-1 space-y-2">
            <Link
              to="/admin"
              className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400"
            >
              <BarChart size={20} />
              <span>Overview</span>
            </Link>
            <Link
              to="/admin/users"
              className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400"
            >
              <Users size={20} />
              <span>Manage Users</span>
            </Link>
            <Link
              to="/admin/payments"
              className="flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-bold transition-all duration-200 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary-600 dark:hover:text-primary-400"
            >
              <CreditCard size={20} />
              <span>Payments</span>
            </Link>
          </div>
        </div>
        <main className="flex-1 p-8 lg:p-10 max-w-6xl">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/payments" element={<AdminPayments />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const AdminOverview = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api
      .get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-primary-600/30 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold text-slate-900 dark:bg-text-white">
        Admin Overview
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-text-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest mb-2">
            Total Users
          </p>
          <p className="text-4xl font-black text-slate-900 dark:bg-text-white">
            {stats.total_users}
          </p>
        </div>
        <div className="bg-text-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest mb-2">
            Students
          </p>
          <p className="text-4xl font-black text-blue-600 dark:text-blue-400">
            {stats.total_students}
          </p>
        </div>
        <div className="bg-text-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest mb-2">
            Teachers
          </p>
          <p className="text-4xl font-black text-primary-600 dark:text-primary-500">
            {stats.total_teachers}
          </p>
        </div>
        <div className="bg-text-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
          <p className="text-slate-500 dark:text-slate-400 font-bold text-sm uppercase tracking-widest mb-2">
            Payments
          </p>
          <p className="text-4xl font-black text-emerald-600 dark:text-emerald-500">
            {stats.total_payments}
          </p>
        </div>
      </div>
    </div>
  );
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api
      .get("/admin/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-slate-900 dark:bg-text-white">
        Manage Users
      </h2>
      <div className="bg-text-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Email
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Role
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Status
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                >
                  <td className="px-8 py-6 text-slate-900 dark:text-slate-300 font-medium">
                    {user.email}
                  </td>
                  <td className="px-8 py-6">
                    <span className="capitalize px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold border border-slate-200 dark:border-slate-700">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                        user.is_active
                          ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800/30"
                          : "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-100 dark:border-red-800/30"
                      }`}
                    >
                      {user.is_active ? "Active" : "Banned"}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-primary-600 dark:text-primary-400 font-bold hover:underline transition-all">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    api
      .get("/admin/payments")
      .then((res) => setPayments(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-slate-900 dark:bg-text-white">
        Payment History
      </h2>
      <div className="bg-text-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Order ID
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Teacher ID
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
                  Coins
                </th>
                <th className="px-8 py-5 font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs text-right">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {payments.map((payment) => (
                <tr
                  key={payment._id}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors"
                >
                  <td className="px-8 py-6 font-mono text-sm text-slate-600 dark:text-slate-400">
                    {payment.razorpay_order_id}
                  </td>
                  <td className="px-8 py-6 font-mono text-xs text-slate-500 dark:text-slate-500">
                    {payment.teacher_id}
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-lg font-black text-slate-900 dark:bg-text-white">
                      {payment.amount}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right text-slate-500 dark:text-slate-400 font-medium">
                    {new Date(payment.created_at).toLocaleDateString(
                      undefined,
                      { dateStyle: "medium" },
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
