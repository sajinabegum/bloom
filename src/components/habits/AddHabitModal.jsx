import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import useHabitStore from "../../store/useHabitStore";

const AddHabitModal = ({ closeModal }) => {
  const [title, setTitle] = useState("");
  const inputRef = useRef(null);
  const { addHabit } = useHabitStore();

  useEffect(() => {
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  const handleAddHabit = (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    addHabit(title);
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-5">
      <motion.form
        initial={{ y: 260, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onSubmit={handleAddHabit}
        className="w-full max-w-lg rounded-t-[32px] border border-white/10 bg-[#171A21] p-6 shadow-2xl shadow-black/40 sm:rounded-3xl"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">Add habit</h2>
          <button
            type="button"
            onClick={closeModal}
            className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 text-slate-300 transition hover:bg-white/5"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Habit title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-[#0F1115] px-5 py-4 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-400/15"
        />
        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="flex-1 rounded-2xl bg-emerald-500 py-4 font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-60"
            disabled={!title.trim()}
          >
            Create Habit
          </button>
          <button
            type="button"
            onClick={closeModal}
            className="flex-1 rounded-2xl border border-white/10 bg-[#0F1115] py-4 transition hover:bg-white/5"
          >
            Cancel
          </button>
        </div>
      </motion.form>
    </div>
  );
};

export default AddHabitModal;
