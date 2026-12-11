import { create } from 'zustand';
import { LAB_CATALOG, LabCategory } from '@/schema/labs';

const THEME_KEY = 'puffin_theme_v1';
const COMPLETED_KEY = 'puffin_completed_labs_v1';

export type AppTheme = 'light' | 'dark';

function getInitialLabId(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const labId = params.get('lab');
  if (labId && LAB_CATALOG.some((l) => l.id === labId && l.status === 'ready')) {
    return labId;
  }
  return null;
}

function getInitialTheme(): AppTheme {
  if (typeof window === 'undefined') return 'light';
  const saved = localStorage.getItem(THEME_KEY);
  return saved === 'dark' ? 'dark' : 'light';
}

function getInitialCompleted(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function syncUrl(labId: string | null) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (labId) url.searchParams.set('lab', labId);
  else url.searchParams.delete('lab');
  window.history.replaceState({}, '', url.toString());
}

function applyThemeClass(theme: AppTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('theme-dark', theme === 'dark');
}

interface AppState {
  activeCategory: LabCategory;
  activeLabId: string | null;
  theme: AppTheme;
  completedLabs: string[];
  setActiveCategory: (cat: LabCategory) => void;
  openLab: (labId: string) => void;
  goHome: () => void;
  toggleTheme: () => void;
  markLabCompleted: (labId: string, done?: boolean) => void;
}

const initTheme = getInitialTheme();
applyThemeClass(initTheme);

export const useAppStore = create<AppState>((set) => ({
  activeCategory: 'principle',
  activeLabId: getInitialLabId(),
  theme: initTheme,
  completedLabs: getInitialCompleted(),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  openLab: (activeLabId) => {
    syncUrl(activeLabId);
    set({ activeLabId });
  },
  goHome: () => {
    syncUrl(null);
    set({ activeLabId: null });
  },
  toggleTheme: () =>
    set((s) => {
      const next: AppTheme = s.theme === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // 忽略存储限制
      }
      applyThemeClass(next);
      return { theme: next };
    }),
  markLabCompleted: (labId, done = true) =>
    set((s) => {
      const setIds = new Set(s.completedLabs);
      if (done) setIds.add(labId);
      else setIds.delete(labId);
      const next = Array.from(setIds);
      try {
        localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // 忽略存储限制
      }
      return { completedLabs: next };
    }),
}));
