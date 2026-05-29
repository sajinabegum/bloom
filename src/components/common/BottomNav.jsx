import { NavLink } from "react-router-dom";
import { BookOpen, ChartColumn, House, Sparkles, User } from "lucide-react";

const navItems = [
  { path: "/dashboard", label: "Home", icon: House },
  { path: "/analytics", label: "Stats", icon: ChartColumn },
  { path: "/journal", label: "Journal", icon: BookOpen },
  { path: "/ai", label: "Coach", icon: Sparkles },
  { path: "/profile", label: "Profile", icon: User },
];

const BottomNav = () => {
  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 px-4" aria-label="Primary">
      <div className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-3xl border border-white/10 bg-[#171A21]/95 px-3 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs transition ${
                isActive
                  ? "bg-emerald-400/12 text-emerald-300"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon size={20} aria-hidden="true" />
            <span className="max-w-full truncate">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
