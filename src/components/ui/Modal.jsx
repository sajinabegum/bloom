import { motion } from "framer-motion";

const Modal = ({ children, closeModal }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-[#171A21] border border-white/10 rounded-3xl p-6"
      >
        <button onClick={closeModal} className="mb-5 text-gray-400">
          Close
        </button>
        {children}
      </motion.div>
    </div>
  );
};

export default Modal;