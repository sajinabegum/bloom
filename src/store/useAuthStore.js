import { create } from 'zustand';

const AUTH_STORAGE_KEY = 'bloom-user';
const isDevAuthEnabled = import.meta.env.DEV || import.meta.env.MODE === 'test';

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
};

const persistUser = (user) => {
  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    return;
  }

  localStorage.removeItem(AUTH_STORAGE_KEY);
};

const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  error: null,
  isDevAuthEnabled,

  login: async (email, password) => {
    if (!email?.trim() || !password?.trim()) {
      set({ error: 'Enter an email and password to continue.', loading: false });
      return false;
    }

    const user = {
      email: email.trim(),
      uid: `local-${email.trim().toLowerCase()}`,
      displayName: email.trim().split('@')[0] || 'Bloom user',
      isTemporary: false,
    };

    persistUser(user);
    set({ user, loading: false, error: null });
    return true;
  },

  signup: async (email, password) => {
    return useAuthStore.getState().login(email, password);
  },

  devLogin: async () => {
    if (!isDevAuthEnabled) {
      set({ error: 'Temporary login is only available in development and test builds.' });
      return false;
    }

    const user = {
      email: 'tester@bloom.local',
      uid: 'temp-dev-user',
      displayName: 'Bloom Tester',
      isTemporary: true,
    };

    persistUser(user);
    set({ user, loading: false, error: null });
    return true;
  },

  logout: async () => {
    persistUser(null);
    set({ user: null, loading: false, error: null });
  },

  init: () => {
    set({ user: getStoredUser(), loading: false, error: null });
  },
}));

export default useAuthStore;
