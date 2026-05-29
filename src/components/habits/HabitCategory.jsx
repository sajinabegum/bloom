const HabitCategory = ({ category, habits, onComplete }) => {
  const categoryEmojis = {
    Health: "💪",
    Learning: "📚",
    Productivity: "⚡",
    Mindfulness: "🧘",
    Other: "🌟",
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3">
        {categoryEmojis[category] || "📌"} {category}
      </h3>
      <div className="space-y-3">
        {habits.map((habit) => (
          <HabitCard key={habit.id} habit={habit} onComplete={onComplete} />
        ))}
      </div>
    </div>
  );
};

import HabitCard from "./HabitCard";
export default HabitCategory;