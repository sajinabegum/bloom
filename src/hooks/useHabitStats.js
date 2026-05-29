import useHabitStore from "../store/useHabitStore";

const useHabitStats = () => {
  const habits = useHabitStore((state) => state.habits);

  const total = habits.length;
  const completed = habits.filter((h) => h.completed).length;
  const percentage = total ? Math.floor((completed / total) * 100) : 0;
  const currentStreak = habits.reduce((max, h) => Math.max(max, h.streak), 0);

  return { total, completed, percentage, currentStreak };
};

export default useHabitStats;