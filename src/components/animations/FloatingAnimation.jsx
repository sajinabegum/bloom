import { motion } from "framer-motion";

const FloatingAnimation = ({ children }) => {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 3 }}
    >
      {children}
    </motion.div>
  );
};

export default FloatingAnimation;