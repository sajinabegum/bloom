import { useEffect, useState } from "react";
import { Leaf, Loader2, TestTube2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import useAuthStore from "../store/useAuthStore";

const Auth = () => {
  const navigate = useNavigate();
  const { user, error, isDevAuthEnabled, login, signup, devLogin } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const didLogin = isLogin
      ? await login(email, password)
      : await signup(email, password);

    setIsSubmitting(false);

    if (didLogin) {
      navigate("/dashboard", { replace: true });
    }
  };

  const handleDevLogin = async () => {
    setIsSubmitting(true);
    const didLogin = await devLogin();
    setIsSubmitting(false);

    if (didLogin) {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <main className="min-h-screen bg-[#0F1115] px-5 py-8 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-5xl items-center justify-center">
        <section className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-[#171A21]/80 shadow-2xl shadow-black/30 backdrop-blur-xl md:grid-cols-[1fr_0.9fr]">
          <div className="relative hidden min-h-[560px] bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.28),transparent_32%),radial-gradient(circle_at_70%_70%,rgba(56,189,248,0.22),transparent_34%),#10141B] p-10 md:block">
            <div className="absolute inset-x-10 bottom-10 rounded-3xl border border-white/10 bg-black/20 p-6 backdrop-blur">
              <p className="text-sm uppercase tracking-[0.24em] text-emerald-200/80">Bloom Habit Lab</p>
              <h1 className="mt-4 text-5xl font-bold leading-tight">Grow a better daily rhythm.</h1>
              <p className="mt-4 max-w-md text-slate-300">
                Track habits, earn XP, reflect in your journal, and test the app fast without touching production credentials.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                <Leaf size={26} />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Bloom</h1>
                <p className="text-sm text-slate-400">Testing-friendly sign in</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="email">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300" htmlFor="password">
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter any test password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                />
              </div>

              {error && (
                <p className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </p>
              )}

              <Button type="submit" variant="gradient" className="flex w-full items-center justify-center gap-2" disabled={isSubmitting}>
                {isSubmitting && <Loader2 size={18} className="animate-spin" />}
                {isLogin ? "Sign in" : "Create account"}
              </Button>
            </form>

            {isDevAuthEnabled && (
              <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4">
                <Button
                  variant="secondary"
                  className="flex w-full items-center justify-center gap-2"
                  onClick={handleDevLogin}
                  disabled={isSubmitting}
                >
                  <TestTube2 size={18} />
                  Continue as tester
                </Button>
                <p className="mt-3 text-center text-xs text-emerald-100/70">
                  Available only in development and test builds.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setIsLogin((value) => !value)}
              className="mt-6 w-full text-center text-sm text-sky-300 transition hover:text-sky-200"
            >
              {isLogin ? "Need an account? Create one" : "Already have an account? Sign in"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Auth;
