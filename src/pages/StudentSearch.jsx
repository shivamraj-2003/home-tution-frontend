import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-hot-toast";
import {
  Search,
  MapPin,
  Lock,
  Unlock,
  GraduationCap,
  IndianRupee,
  Filter,
  Phone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const StudentSearch = () => {
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({
    subject: "",
    location: "",
    min_budget: "",
  });
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const res = await api.get(`/profiles/students/search?${query}`);
      setStudents(res.data);
    } catch (err) {
      toast.error("Failed to search students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleUnlock = async (studentId) => {
    try {
      const res = await api.post(`/coins/unlock/${studentId}`);
      toast.success(res.data.message);
      fetchStudents();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Unlock failed");
    }
  };

  const inputClasses =
    "w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition text-slate-900 dark:text-white";
  const iconClasses =
    "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Student Requests
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Discover students looking for tutors in your area.
          </p>
        </div>
      </header>

      {/* Filters Card */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex items-center space-x-2 mb-6 text-primary-600 dark:text-primary-400">
          <Filter size={20} />
          <span className="font-bold uppercase tracking-wider text-sm">
            Filter Search
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="group">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 ml-1">
              Subject
            </label>
            <div className="relative">
              <div className={iconClasses}>
                <GraduationCap size={20} />
              </div>
              <input
                className={inputClasses}
                placeholder="e.g. Maths"
                value={filters.subject}
                onChange={(e) =>
                  setFilters({ ...filters, subject: e.target.value })
                }
              />
            </div>
          </div>
          <div className="group">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 ml-1">
              Location
            </label>
            <div className="relative">
              <div className={iconClasses}>
                <MapPin size={20} />
              </div>
              <input
                className={inputClasses}
                placeholder="e.g. Mumbai"
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
              />
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={fetchStudents}
            className="bg-primary-600 text-white h-[56px] rounded-2xl font-bold hover:bg-primary-700 transition flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20"
          >
            <Search size={20} />
            Find Students
          </motion.button>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {loading ? (
            [1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 animate-pulse"
              >
                <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-full w-2/3 mb-4"></div>
                <div className="h-4 bg-slate-50 dark:bg-slate-800 rounded-full w-1/3 mb-8"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-50 dark:bg-slate-800 rounded-full w-full"></div>
                  <div className="h-4 bg-slate-50 dark:bg-slate-800 rounded-full w-5/6"></div>
                </div>
              </div>
            ))
          ) : students.length > 0 ? (
            students.map((student, idx) => (
              <motion.div
                key={student._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="group bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/5"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {student.name || "Anonymous Student"}
                    </h3>
                    <div className="mt-1 flex items-center space-x-2">
                      <span className="text-primary-600 dark:text-primary-400 font-bold text-sm bg-primary-50 dark:bg-primary-900/20 px-3 py-1 rounded-lg border border-primary-100 dark:border-primary-800/50">
                        Class: {student.student_class || "N/A"}
                      </span>
                    </div>
                  </div>
                  {student.is_unlocked ? (
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-800/30">
                      <Unlock size={20} />
                    </div>
                  ) : (
                    <div className="bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700/50">
                      <Lock size={20} />
                    </div>
                  )}
                </div>

                <div className="space-y-4 mb-8 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700/50 text-slate-400 dark:text-slate-500">
                      <GraduationCap size={18} />
                    </div>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {student.subjects?.join(", ") || "No subjects listed"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700/50 text-slate-400 dark:text-slate-500">
                      <MapPin size={18} />
                    </div>
                    <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                      {student.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-700/50 text-slate-400 dark:text-slate-500">
                      <IndianRupee size={18} />
                    </div>
                    <span className="font-bold text-slate-900 dark:text-white">
                      Budget: ₹{student.budget}/month
                    </span>
                  </div>
                </div>

                {!student.is_unlocked ? (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleUnlock(student._id)}
                    className="w-full bg-primary-600 text-white py-4 rounded-2xl font-bold hover:bg-primary-700 transition shadow-lg shadow-primary-500/10 flex items-center justify-center gap-2"
                  >
                    <Unlock size={18} />
                    Unlock Contact (50 Coins)
                  </motion.button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-primary-50 dark:bg-primary-900/10 rounded-2xl border border-primary-100 dark:border-primary-800/50"
                  >
                    <p className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-2">
                      Contact Details
                    </p>
                    <div className="flex items-center gap-3 text-slate-900 dark:text-white font-black text-xl">
                      <Phone size={20} className="text-primary-500" />
                      {student.contact_number}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full bg-white dark:bg-slate-900 p-20 rounded-[3rem] border border-dashed border-slate-200 dark:border-slate-800 text-center"
            >
              <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100 dark:border-slate-800">
                <Search
                  size={32}
                  className="text-slate-400 dark:text-slate-600"
                />
              </div>
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                No matches found
              </p>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Try adjusting your filters to find more students.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default StudentSearch;
