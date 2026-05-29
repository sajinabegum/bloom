import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const LoadingScreen = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F1115] text-white">
      <motion.div
        animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
      >
        <Leaf size={34} />
      </motion.div>
      <h1 className="mt-8 text-3xl font-bold">Bloom</h1>
      <p className="mt-3 text-slate-400">Preparing your space...</p>
    </div>
  );
};

export default LoadingScreen;
