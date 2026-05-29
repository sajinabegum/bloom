import { motion } from "framer-motion";

const GlowOrb = () => {
  return (
    <motion.div
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ repeat: Infinity, duration: 3 }}
      className="w-40 h-40 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl"
    />
  );
};

export default GlowOrb;