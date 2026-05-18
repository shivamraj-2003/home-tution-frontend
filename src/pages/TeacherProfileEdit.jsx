import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Save,
  User,
  GraduationCap,
  Briefcase,
  BookOpen,
  MapPin,
  IndianRupee,
  Clock,
} from "lucide-react";

const TeacherProfileEdit = () => {
  const [profile, setProfile] = useState({
    name: "",
    qualification: "",
    experience: "",
    subjects: "",
    location: "",
    fees: "",
    availability: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    api
      .get("/profiles/teacher/me")
      .then((res) => {
        const data = res.data;
        setProfile({
          ...data,
          subjects: data.subjects?.join(", ") || "",
          experience: data.experience || "",
          fees: data.fees || "",
        });
      })
      .catch((err) => toast.error("Failed to load profile"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const formattedProfile = {
      ...profile,
      subjects: profile.subjects
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s),
      experience: parseInt(profile.experience) || 0,
      fees: parseFloat(profile.fees) || 0,
    };

    try {
      await api.put("/profiles/teacher/me", formattedProfile);
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const inputClasses =
    "w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition text-slate-900 dark:bg-text-white";
  const labelClasses =
    "block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 ml-1";
  const iconClasses =
    "absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl"
    >
      <div className="bg-text-white dark:bg-slate-900 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none transition-colors duration-300">
        <header className="mb-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:bg-text-white">
            Professional Profile
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Highlight your expertise and attract more students.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="group">
            <label className={labelClasses}>Full Name</label>
            <div className="relative">
              <div className={iconClasses}>
                <User size={20} />
              </div>
              <input
                className={inputClasses}
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                placeholder="Dr. John Smith"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group">
              <label className={labelClasses}>Highest Qualification</label>
              <div className="relative">
                <div className={iconClasses}>
                  <GraduationCap size={20} />
                </div>
                <input
                  className={inputClasses}
                  value={profile.qualification}
                  onChange={(e) =>
                    setProfile({ ...profile, qualification: e.target.value })
                  }
                  placeholder="e.g. PhD in Physics"
                />
              </div>
            </div>
            <div className="group">
              <label className={labelClasses}>Experience (Years)</label>
              <div className="relative">
                <div className={iconClasses}>
                  <Briefcase size={20} />
                </div>
                <input
                  type="number"
                  className={inputClasses}
                  value={profile.experience}
                  onChange={(e) =>
                    setProfile({ ...profile, experience: e.target.value })
                  }
                  placeholder="5"
                />
              </div>
            </div>
          </div>

          <div className="group">
            <label className={labelClasses}>Expertise Subjects</label>
            <div className="relative">
              <div className={iconClasses}>
                <BookOpen size={20} />
              </div>
              <input
                className={inputClasses}
                value={profile.subjects}
                onChange={(e) =>
                  setProfile({ ...profile, subjects: e.target.value })
                }
                placeholder="Quantum Mechanics, Calculus, Thermodynamics"
              />
            </div>
          </div>

          <div className="group">
            <label className={labelClasses}>Service Location</label>
            <div className="relative">
              <div className={iconClasses}>
                <MapPin size={20} />
              </div>
              <input
                className={inputClasses}
                value={profile.location}
                onChange={(e) =>
                  setProfile({ ...profile, location: e.target.value })
                }
                placeholder="e.g. South Delhi, Online"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group">
              <label className={labelClasses}>Monthly Fees (₹)</label>
              <div className="relative">
                <div className={iconClasses}>
                  <IndianRupee size={20} />
                </div>
                <input
                  type="number"
                  className={inputClasses}
                  value={profile.fees}
                  onChange={(e) =>
                    setProfile({ ...profile, fees: e.target.value })
                  }
                  placeholder="2000"
                />
              </div>
            </div>
            <div className="group">
              <label className={labelClasses}>Weekly Availability</label>
              <div className="relative">
                <div className={iconClasses}>
                  <Clock size={20} />
                </div>
                <input
                  className={inputClasses}
                  value={profile.availability}
                  onChange={(e) =>
                    setProfile({ ...profile, availability: e.target.value })
                  }
                  placeholder="e.g. Mon-Fri: 6 PM onwards"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-primary-600 bg-text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center space-x-2"
          >
            {isSaving ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Save size={20} />
                <span>Publish Updates</span>
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default TeacherProfileEdit;
