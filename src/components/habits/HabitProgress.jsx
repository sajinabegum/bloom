import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const HabitProgress = ({ percentage, count, total }) => {
  return (
    <div className="flex items-center gap-4 bg-[#171A21] rounded-3xl p-5 border border-white/10">
      <div className="w-16 h-16">
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          styles={buildStyles({
            textColor: "#a78bfa",
            pathColor: "#a78bfa",
            trailColor: "#2d2b3a",
            textSize: "22px",
          })}
        />
      </div>
      <div>
        <p className="text-gray-400 text-sm">Habits completed</p>
        <p className="text-xl font-bold">
          {count}/{total}
        </p>
      </div>
    </div>
  );
};

export default HabitProgress;