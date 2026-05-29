import { create } from "zustand";
import { persist } from "zustand/middleware";

const useXPStore = create(
  persist(
    (set) => ({
      xp: 0,

      addXP: (amount) =>
        set((state) => ({ xp: state.xp + Math.max(0, Number(amount) || 0) })),

      resetXP: () => set({ xp: 0 }),
    }),
    { name: "bloom-xp" }
  )
);

export default useXPStore;
