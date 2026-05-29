import { Flame } from "lucide-react";

const HabitStreak = ({ streak }) => {
  return (
    <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 rounded-full px-4 py-1">
      <Flame size={16} className="text-orange-400" />
      <span className="text-orange-400 font-semibold">{streak} days</span>
    </div>
  );
};

export default HabitStreak;