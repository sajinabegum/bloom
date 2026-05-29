import useAuthStore from "../../store/useAuthStore";
import useXPStore from "../../store/useXPStore";

const TopBar = () => {
  const { xp } = useXPStore();
  const user = useAuthStore((state) => state.user);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="mb-8 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="truncate text-sm text-slate-400">
          {greeting}, {user?.displayName || "friend"}
        </p>
        <h1 className="mt-1 text-3xl font-bold">Bloom</h1>
      </div>
      <div className="shrink-0 rounded-2xl border border-white/10 bg-[#171A21] px-5 py-3">
        <p className="font-semibold text-emerald-300">{xp} XP</p>
      </div>
    </div>
  );
};

export default TopBar;
