import { motion } from "framer-motion";

const PulseGlow = ({ children }) => {
  return (
    <motion.div
      animate={{
        boxShadow: [
          "0 0 10px rgba(139,92,246,0.2)",
          "0 0 40px rgba(139,92,246,0.6)",
          "0 0 10px rgba(139,92,246,0.2)",
        ],
      }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="rounded-3xl"
    >
      {children}
    </motion.div>
  );
};

export default PulseGlow;