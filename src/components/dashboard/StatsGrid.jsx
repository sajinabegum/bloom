const StatsGrid = ({ total = 0, completed = 0, xp = 0 }) => {
  const completionRate = total ? Math.round((completed / total) * 100) : 0;
  const level = Math.floor(xp / 100) + 1;
  const stats = [
    { label: "Habits", value: total },
    { label: "Completed", value: `${completionRate}%` },
    { label: "Level", value: level },
    { label: "Focus", value: completionRate >= 75 ? "High" : completionRate >= 40 ? "Steady" : "Build" },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-3xl border border-white/10 bg-[#171A21] p-5"
        >
          <p className="text-sm text-slate-400">{stat.label}</p>
          <h2 className="mt-2 text-2xl font-bold">{stat.value}</h2>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
