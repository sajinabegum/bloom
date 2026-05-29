import { motion } from "framer-motion";
import Card from "../ui/Card";

const DailyQuote = () => {
  const quotes = [
    "Small steps lead to big changes.",
    "Consistency is the key to growth.",
    "Your future is planted today.",
    "Every habit is a seed of transformation.",
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <Card className="mb-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <p className="text-gray-300 italic">"{randomQuote}"</p>
        <div className="mt-3 text-xs text-purple-400">Daily Bloom Inspiration</div>
      </motion.div>
    </Card>
  );
};

export default DailyQuote;