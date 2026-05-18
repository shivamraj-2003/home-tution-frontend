import { useState, useEffect } from "react";
import api from "../services/api";
import { toast } from "react-hot-toast";
import {
  Wallet,
  PlusCircle,
  Check,
  Zap,
  Sparkles,
  IndianRupee,
} from "lucide-react";
import { motion } from "framer-motion";

const TeacherWallet = () => {
  const [balance, setBalance] = useState({
    coins_balance: 0,
    free_unlocks_used: 0,
    free_limit: 2,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBalance();

    const params = new URLSearchParams(window.location.search);
    if (params.get("success")) {
      toast.success("Payment successful! Coins added to your wallet.");
    }
  }, []);

  const fetchBalance = async () => {
    try {
      const res = await api.get("/coins/balance");
      setBalance(res.data);
    } catch (err) {
      toast.error("Failed to fetch balance");
    }
  };

  const handleBuyCoins = async (packageId) => {
    setLoading(true);
    try {
      const res = await api.post(`/payments/create-order/${packageId}`);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: res.data.amount,
        currency: res.data.currency,
        name: "TuitionFlow",
        description: "Purchase Coins",
        order_id: res.data.id,
        handler: async function (response) {
          try {
            await api.post("/payments/verify", response);
            toast.success("Payment successful!");
            fetchBalance();
          } catch (err) {
            toast.error("Payment verification failed");
          }
        },
        prefill: {
          email: "teacher@example.com",
        },
        theme: {
          color: "#3b82f6",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error("Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <header>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          My Coin Wallet
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Manage your balance and purchase credits to unlock student leads.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-primary-600 to-blue-700 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-primary-500/20">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-12">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                <Wallet size={32} />
              </div>
              <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold border border-white/10">
                Active Balance
              </span>
            </div>

            <div className="space-y-1">
              <p className="text-primary-100 font-medium opacity-80 uppercase tracking-widest text-xs">
                Available Coins
              </p>
              <h3 className="text-6xl font-black">{balance.coins_balance}</h3>
            </div>

            <div className="mt-12 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-primary-600 bg-primary-400 flex items-center justify-center text-[10px] font-bold"
                  >
                    C
                  </div>
                ))}
              </div>
              <p className="text-primary-100 font-bold">
                {balance.free_limit - balance.free_unlocks_used} Free Unlocks
                Remaining
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-center transition-colors">
          <div className="flex items-center space-x-3 mb-6">
            <Zap className="text-amber-500" size={24} />
            <h4 className="text-xl font-bold text-slate-900 dark:text-white">
              Benefits
            </h4>
          </div>
          <ul className="space-y-4">
            {[
              "Unlock full contact details",
              "Direct access to leads",
              "Priority search listing",
              "No commission charges",
            ].map((benefit, i) => (
              <li
                key={i}
                className="flex items-center space-x-3 text-slate-600 dark:text-slate-400"
              >
                <div className="w-5 h-5 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center flex-shrink-0">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="font-medium">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section>
        <div className="flex items-center space-x-3 mb-8">
          <Sparkles className="text-primary-600" size={24} />
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Refill Your Wallet
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              id: "pack_1",
              name: "Starter Pack",
              coins: 200,
              price: 200,
              icon: <Zap size={24} />,
            },
            {
              id: "pack_2",
              name: "Popular Choice",
              coins: 500,
              price: 450,
              recommended: true,
              icon: <Sparkles size={24} />,
            },
            {
              id: "pack_3",
              name: "Professional",
              coins: 1000,
              price: 800,
              icon: <PlusCircle size={24} />,
            },
          ].map((pkg) => (
            <div
              key={pkg.id}
              className={`group relative bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border-2 transition-all duration-300 flex flex-col items-center text-center ${
                pkg.recommended
                  ? "border-primary-500 shadow-2xl shadow-primary-500/10"
                  : "border-slate-200 dark:border-slate-800 hover:border-primary-400 dark:hover:border-primary-600"
              }`}
            >
              {pkg.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white text-xs font-black px-4 py-1.5 rounded-full tracking-widest uppercase shadow-lg">
                  Best Value
                </div>
              )}

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                  pkg.recommended
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 group-hover:text-primary-600 dark:group-hover:text-primary-400 border border-slate-100 dark:border-slate-700/50"
                }`}
              >
                {pkg.icon}
              </div>

              <h4 className="text-lg font-bold text-slate-500 dark:text-slate-400 mb-2">
                {pkg.name}
              </h4>
              <div className="flex items-baseline mb-1">
                <span className="text-5xl font-black text-slate-900 dark:text-white">
                  {pkg.coins}
                </span>
                <span className="ml-2 font-bold text-slate-500 dark:text-slate-400">
                  Coins
                </span>
              </div>

              <div className="mt-6 flex items-center text-3xl font-black text-slate-900 dark:text-white">
                <IndianRupee
                  size={24}
                  className="text-slate-400 dark:text-slate-500 mr-1"
                />
                <span>{pkg.price}</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={loading}
                onClick={() => handleBuyCoins(pkg.id)}
                className={`mt-10 w-full py-4 rounded-2xl font-bold transition-all ${
                  pkg.recommended
                    ? "bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/20"
                    : "bg-slate-900 dark:bg-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-700 shadow-md"
                } disabled:opacity-50`}
              >
                {loading ? "Processing..." : "Buy Now"}
              </motion.button>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default TeacherWallet;
