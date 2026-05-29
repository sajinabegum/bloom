import { create } from "zustand";
import { persist } from "zustand/middleware";

const useHabitStore = create(
  persist(
    (set) => ({
      habits: [],

      addHabit: (title) => {
        const cleanTitle = title.trim();
        if (!cleanTitle) return;

        set((state) => ({
          habits: [
            ...state.habits,
            {
              id: crypto.randomUUID?.() || Date.now().toString(),
              title: cleanTitle,
              completed: false,
              streak: 0,
              xp: 10,
            },
          ],
        }));
      },

      toggleHabit: (id) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? {
                  ...habit,
                  completed: !habit.completed,
                  streak: habit.completed ? Math.max(0, habit.streak - 1) : habit.streak + 1,
                }
              : habit
          ),
        })),

      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        })),
    }),
    { name: "bloom-habits" }
  )
);

export default useHabitStore;
