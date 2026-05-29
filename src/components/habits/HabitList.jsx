import HabitCard from "./HabitCard";

const HabitList = ({ habits, onComplete }) => {
  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} onComplete={onComplete} />
      ))}
    </div>
  );
};

export default HabitList;