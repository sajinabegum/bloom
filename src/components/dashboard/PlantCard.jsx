import { motion } from "framer-motion";
import Card from "../ui/Card";

const PlantCard = () => {
  return (
    <Card className="mb-6 flex flex-col items-center justify-center text-center">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="text-7xl"
      >
        🌱
      </motion.div>
      <h2 className="text-2xl font-bold mt-4">Your Plant is Growing</h2>
      <p className="text-gray-400 mt-2">Complete habits to evolve your bloom.</p>
    </Card>
  );
};

export default PlantCard;