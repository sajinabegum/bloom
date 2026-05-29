import BottomNav from "../components/common/BottomNav";
import PageWrapper from "../components/common/PageWrapper";
import TopBar from "../components/common/TopBar";
import Card from "../components/ui/Card";
import useHabitStore from "../store/useHabitStore";
import useXPStore from "../store/useXPStore";

const Analytics = () => {
  const habits = useHabitStore((state) => state.habits);
  const xp = useXPStore((state) => state.xp);
  const completed = habits.filter((habit) => habit.completed).length;
  const total = habits.length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;
  const level = Math.floor(xp / 100) + 1;

  return (
    <PageWrapper>
      <TopBar />
      <h2 className="mb-6 text-2xl font-bold">Your Analytics</h2>
      <div className="mb-6 grid grid-cols-2 gap-4">
        <Card className="text-center">
          <p className="text-sm text-slate-400">Total Habits</p>
          <h3 className="mt-2 text-3xl font-bold">{total}</h3>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-slate-400">Completed Today</p>
          <h3 className="mt-2 text-3xl font-bold">{completed}</h3>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-slate-400">Completion</p>
          <h3 className="mt-2 text-3xl font-bold">{completionRate}%</h3>
        </Card>
        <Card className="text-center">
          <p className="text-sm text-slate-400">Level</p>
          <h3 className="mt-2 text-3xl font-bold">{level}</h3>
        </Card>
      </div>
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">Daily completion</h3>
          <span className="text-sm text-emerald-300">{completionRate}%</span>
        </div>
        <div className="h-4 overflow-hidden rounded-full bg-[#0F1115]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        <p className="mt-4 text-sm text-slate-400">
          {total ? "Keep completing habits to build your streak and XP." : "Create a habit to unlock analytics."}
        </p>
      </Card>
      <BottomNav />
    </PageWrapper>
  );
};

export default Analytics;
