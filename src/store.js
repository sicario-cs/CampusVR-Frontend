import { create } from 'zustand';
import { loginUser, registerUser, setAuthToken } from './api';
import { FLOORS } from './config';

// localStorage can be blocked (private mode); then things just aren't remembered
function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
function save(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

const savedUser = load('user');
setAuthToken(savedUser?.token);

// Global app state shared by the HTML UI and the 3D scene.
export const useAppStore = create((set, get) => ({
  // Logged-in user: { name, email, role: 'user' | 'admin', token } or null (the tour needs a login)
  user: savedUser,
  login: async (email, password) => get().startSession(await loginUser(email, password)),
  register: async (name, email, password) => get().startSession(await registerUser(name, email, password)),
  startSession: ({ token, user }) => {
    const session = { ...user, token };
    save('user', session);
    setAuthToken(token);
    set({ user: session });
  },
  logout: () => {
    save('user', null);
    setAuthToken(null);
    set({ user: null });
  },

  // Current floor (see config.js). Switching floors starts a fresh visit.
  floor: FLOORS[0],
  setFloor: (floorId) => {
    const floor = FLOORS.find((f) => f.id === floorId);
    if (floor) set({ floor, mode: 'walk' });
  },

  // Camera mode: 'walk' (first person) | 'overview' (orbit from above)
  mode: 'walk',
  setMode: (mode) => set({ mode }),
}));
