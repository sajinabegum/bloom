import { motion } from "framer-motion";
import { CheckCircle2, Flame, Trash2 } from "lucide-react";
import useHabitStore from "../../store/useHabitStore";

const HabitCard = ({ habit, onComplete }) => {
  const deleteHabit = useHabitStore((state) => state.deleteHabit);

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      className={`rounded-3xl border p-5 transition-all ${
        habit.completed
          ? "bg-green-500/10 border-green-500/30"
          : "bg-[#171A21]/80 border-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold">{habit.title}</h2>
          <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
            <Flame size={16} />
            <span>{habit.streak} day streak</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onComplete(habit)}
            className={`inline-flex h-11 items-center justify-center rounded-2xl px-4 font-medium transition-all ${
              habit.completed ? "bg-emerald-500 text-white" : "bg-violet-500 text-white hover:bg-violet-600"
            }`}
            aria-label={habit.completed ? "Mark habit incomplete" : "Mark habit complete"}
          >
            {habit.completed ? <CheckCircle2 size={20} /> : "Done"}
          </button>
          <button
            type="button"
            onClick={() => deleteHabit(habit.id)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 text-slate-400 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-300"
            aria-label={`Delete ${habit.title}`}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default HabitCard;
