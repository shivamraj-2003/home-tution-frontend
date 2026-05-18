import Navbar from "../components/layout/Navbar";
import { motion } from "framer-motion";
import {
  Search,
  GraduationCap,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/10 blur-[120px]"></div>
          <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-blue-400/10 blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-semibold mb-8 border border-primary-100 dark:border-primary-800"
            >
              <GraduationCap size={16} />
              <span>Personalized Learning for Every Student</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"
            >
              Find the Perfect <br />
              <span className="bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent">
                Home Tutor
              </span>{" "}
              for Success
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-8 text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed"
            >
              Connect with experienced tutors in your area. Personalized
              learning, flexible schedules, and guaranteed progress for every
              subject.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 flex flex-col sm:flex-row justify-center gap-6"
            >
              <Link
                to="/register?role=student"
                className="group flex items-center justify-center bg-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-purple-700 transition-all shadow-xl shadow-purple-500/20 hover:shadow-purple-500/40"
              >
                Find a Tutor
                <ArrowRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </Link>
              <Link
                to="/register?role=teacher"
                className="flex items-center justify-center text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 px-8 py-4 rounded-2xl font-bold text-lg hover:border-purple-600 dark:hover:border-purple-500 transition-all hover:shadow-lg"
              >
                Become a Tutor
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-12 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-primary-600 dark:text-primary-500">
                  1000+
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  Expert Tutors
                </div>
              </div>
              <div className="text-center border-l border-slate-100 dark:border-slate-800">
                <div className="text-4xl md:text-5xl font-black text-primary-600 dark:text-primary-500">
                  5000+
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  Students Helped
                </div>
              </div>
              <div className="text-center md:border-l border-slate-100 dark:border-slate-800">
                <div className="text-4xl md:text-5xl font-black text-primary-600 dark:text-primary-500">
                  50+
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  Subjects
                </div>
              </div>
              <div className="text-center border-l border-slate-100 dark:border-slate-800">
                <div className="text-4xl md:text-5xl font-black text-primary-600 dark:text-primary-500">
                  4.9/5
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  Avg. Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
              Why Choose TuitionFlow?
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg">
              We make home tuition simple, secure, and effective.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            {[
              {
                icon: <Search size={28} />,
                color:
                  "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
                title: "Easy Search",
                desc: "Filter tutors by subject, location, budget, and experience to find your perfect match in minutes.",
              },
              {
                icon: <CheckCircle size={28} />,
                color:
                  "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
                title: "Verified Profiles",
                desc: "Every tutor profile is manually verified by our team to ensure the highest quality and safety.",
              },
              {
                icon: <Users size={28} />,
                color:
                  "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
                title: "Direct Contact",
                desc: "Unlock contact details and chat directly with tutors or students to discuss your requirements.",
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group bg-slate-50 dark:bg-slate-900 p-10 rounded-[2rem] border border-slate-200 dark:border-slate-800 hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/5"
              >
                <div
                  className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-slate-700 dark:text-slate-400 leading-relaxed text-lg">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto bg-primary-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-primary-600/20">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to start your learning journey?
            </h2>
            <p className="text-primary-100 text-xl mb-10 max-w-2xl mx-auto">
              Join thousands of students and tutors on the most trusted home
              tuition platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="bg-white text-purple-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-purple-50 transition-colors"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-3xl font-black text-primary-600 dark:text-primary-500 mb-6 md:mb-0">
              TuitionFlow
            </div>
            <div className="flex space-x-8 text-slate-600 dark:text-slate-400 font-medium">
              <a href="#" className="hover:text-primary-600 transition">
                About
              </a>
              <a href="#" className="hover:text-primary-600 transition">
                Contact
              </a>
              <a href="#" className="hover:text-primary-600 transition">
                Terms
              </a>
              <a href="#" className="hover:text-primary-600 transition">
                Privacy
              </a>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-slate-500 dark:text-slate-400">
            <p>© 2026 TuitionFlow Platform. Designed for modern learning.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
