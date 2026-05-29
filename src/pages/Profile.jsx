import { LogOut, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";

import BottomNav from "../components/common/BottomNav";
import PageWrapper from "../components/common/PageWrapper";
import TopBar from "../components/common/TopBar";
import Card from "../components/ui/Card";
import useAuthStore from "../store/useAuthStore";

const Profile = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <PageWrapper>
      <TopBar />
      <section className="flex flex-col items-center">
        <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 text-white">
          <UserRound size={42} />
        </div>
        <h2 className="text-2xl font-bold">{user?.displayName || "Guest"}</h2>
        <p className="mt-1 text-slate-400">{user?.email}</p>
        {user?.isTemporary && (
          <p className="mt-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">
            Temporary testing session
          </p>
        )}
      </section>

      <Card className="mt-8">
        <h3 className="mb-4 text-lg font-semibold">Settings</h3>
        <div className="space-y-2">
          <button className="w-full rounded-2xl px-3 py-3 text-left text-slate-300 transition hover:bg-white/5">
            Edit Profile
          </button>
          <button className="w-full rounded-2xl px-3 py-3 text-left text-slate-300 transition hover:bg-white/5">
            Notification Settings
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-2xl px-3 py-3 text-left text-red-300 transition hover:bg-red-500/10"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </Card>
      <BottomNav />
    </PageWrapper>
  );
};

export default Profile;
