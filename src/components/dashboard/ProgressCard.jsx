import { motion } from "framer-motion";
import Card from "../ui/Card";

const ProgressCard = ({ progress = 70 }) => {
  return (
    <Card className="mb-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-semibold">Daily Progress</h2>
        <span className="font-bold text-emerald-300">{progress}%</span>
      </div>
      <div className="w-full bg-[#0F1115] h-4 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500"
        />
      </div>
    </Card>
  );
};

export default ProgressCard;
