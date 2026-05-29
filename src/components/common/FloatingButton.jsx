import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const FloatingButton = ({ onClick }) => {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="fixed bottom-28 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-[0_18px_36px_rgba(16,185,129,0.28)]"
      type="button"
      aria-label="Add habit"
    >
      <Plus size={28} />
    </motion.button>
  );
};

export default FloatingButton;
