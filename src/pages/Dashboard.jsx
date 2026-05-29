import { useState } from "react";
import { Plus } from "lucide-react";

import PageWrapper from "../components/common/PageWrapper";
import TopBar from "../components/common/TopBar";
import BottomNav from "../components/common/BottomNav";
import FloatingButton from "../components/common/FloatingButton";
import XPCard from "../components/dashboard/XPCard";
import PlantCard from "../components/dashboard/PlantCard";
import ProgressCard from "../components/dashboard/ProgressCard";
import MoodBanner from "../components/dashboard/MoodBanner";
import StatsGrid from "../components/dashboard/StatsGrid";
import HabitList from "../components/habits/HabitList";
import AddHabitModal from "../components/habits/AddHabitModal";
import useHabitStore from "../store/useHabitStore";
import useXPStore from "../store/useXPStore";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const { habits, toggleHabit } = useHabitStore();
  const { xp, addXP } = useXPStore();

  const completedHabits = habits.filter((habit) => habit.completed).length;
  const progress = habits.length ? Math.round((completedHabits / habits.length) * 100) : 0;

  const handleComplete = (habit) => {
    toggleHabit(habit.id);
    if (!habit.completed) {
      addXP(habit.xp);
    }
  };

  return (
    <PageWrapper>
      <TopBar />
      <MoodBanner />
      <StatsGrid total={habits.length} completed={completedHabits} xp={xp} />
      <XPCard />
      <ProgressCard progress={progress} />
      <PlantCard />

      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Today's Habits</h2>
            <p className="mt-1 text-sm text-slate-400">
              {completedHabits} of {habits.length} complete
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-2 font-medium text-white transition hover:bg-emerald-600"
          >
            <Plus size={18} />
            Add
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#171A21] p-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500/15 text-3xl text-emerald-300">
              <Plus size={30} />
            </div>
            <h2 className="text-2xl font-bold">No habits yet</h2>
            <p className="mt-3 text-slate-400">
              Add one habit to start building momentum today.
            </p>
          </div>
        ) : (
          <HabitList habits={habits} onComplete={handleComplete} />
        )}
      </section>

      <FloatingButton onClick={() => setShowModal(true)} />
      {showModal && <AddHabitModal closeModal={() => setShowModal(false)} />}
      <BottomNav />
    </PageWrapper>
  );
};

export default Dashboard;
