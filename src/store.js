import { create } from 'zustand';
import { fetchPois, loginUser, registerUser, setAuthToken } from './api';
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

const emptyPoi = () => ({
  name: { en: '', ar: '' },
  description: { en: '', ar: '' },
  category: 'other',
  position: null, // set by clicking on the floor
});

// Global app state shared by the HTML UI and the 3D scene.
export const useAppStore = create((set, get) => ({
  // UI language: 'en' | 'ar'
  lang: load('lang') === 'ar' ? 'ar' : 'en',
  setLang: (lang) => {
    save('lang', lang);
    set({ lang });
  },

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
    set({ user: null, draft: null, pois: [], selectedPoiId: null });
  },

  // Current floor (see config.js). Switching floors starts a fresh visit.
  floor: FLOORS[0],
  setFloor: (floorId) => {
    const floor = FLOORS.find((f) => f.id === floorId);
    if (floor) set({ floor, mode: 'walk', pois: [], selectedPoiId: null, draft: null });
  },

  // Camera mode: 'walk' (first person) | 'overview' (orbit from above)
  mode: 'walk',
  setMode: (mode) => set({ mode }),

  // Points of interest loaded from the API
  pois: [],
  poisStatus: 'idle', // 'idle' | 'loading' | 'ready' | 'error'
  loadPois: async (floorId) => {
    set({ poisStatus: 'loading' });
    try {
      const pois = await fetchPois(floorId);
      if (get().floor.id === floorId) set({ pois, poisStatus: 'ready' }); // ignore late answers for another floor
    } catch (err) {
      if (err.response?.status === 401) return get().logout(); // login expired: back to the login page
      console.error(err);
      if (get().floor.id === floorId) set({ poisStatus: 'error' });
    }
  },

  selectedPoiId: null,
  selectPoi: (id) => set({ selectedPoiId: id }),

  // Admin only: the POI being added or edited (shown in PoiForm). While it is open,
  // clicking the floor sets its position instead of walking.
  draft: null,
  startAdding: () => set({ draft: emptyPoi(), selectedPoiId: null }),
  startEditing: (poi) => set({ draft: structuredClone(poi), selectedPoiId: null }),
  updateDraft: (changes) => set((s) => ({ draft: { ...s.draft, ...changes } })),
  setDraftPosition: (point) => {
    const position = { x: +point.x.toFixed(2), y: get().floor.floorY, z: +point.z.toFixed(2) };
    set((s) => ({ draft: { ...s.draft, position } }));
  },
  cancelDraft: () => set({ draft: null }),

  // Short message shown at the bottom of the screen for a few seconds
  toast: null,
  showToast: (message) => {
    set({ toast: { message, id: Date.now() } });
  },
  hideToast: () => set({ toast: null }),
}));
