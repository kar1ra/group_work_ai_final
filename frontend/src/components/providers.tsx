import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { contentLanguageFor, translations, type TranslationKey, type UiLanguage } from "@/lib/translations";
import { applyAttempt, EMPTY_PROGRESS, markVideoStudied, parseProgress, type ProgressState, type StudiedVideo } from "@/lib/progress";
import { readLocal, writeLocal } from "@/lib/storage";

interface AppContextValue {
  language: UiLanguage;
  contentLanguage: "en" | "ru";
  setLanguage: (language: UiLanguage) => void;
  demoMode: boolean;
  setDemoMode: (value: boolean) => void;
  t: (key: TranslationKey) => string;
}
const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<UiLanguage>("en");
  const [demoMode, setDemoMode] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedLanguage = readLocal("brainpath-language");
    if (storedLanguage === "en" || storedLanguage === "ru" || storedLanguage === "kz") setLanguage(storedLanguage);
    const storedDemo = readLocal("brainpath-demo");
    if (storedDemo) setDemoMode(storedDemo === "true");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    writeLocal("brainpath-language", language);
    writeLocal("brainpath-demo", String(demoMode));
    document.documentElement.lang = language;
  }, [language, demoMode, ready]);

  const t = useCallback((key: TranslationKey) => translations[language][key], [language]);
  const value = useMemo(() => ({ language, contentLanguage: contentLanguageFor(language), setLanguage, demoMode, setDemoMode, t }), [language, demoMode, t]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children, value }: { children: ReactNode; value: AuthContextValue }) {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

interface AttemptInput { xp: number; correct: boolean; solved?: boolean; topic: string; video?: StudiedVideo }
interface ProgressContextValue {
  progress: ProgressState;
  recordAttempt: (input: AttemptInput) => void;
  markStudied: (video: StudiedVideo) => void;
  resetProgress: () => void;
}
const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(EMPTY_PROGRESS);
  const ready = useRef(false);
  useEffect(() => {
    setProgress(parseProgress(readLocal("brainpath-progress")));
    ready.current = true;
  }, []);
  useEffect(() => {
    if (ready.current) writeLocal("brainpath-progress", JSON.stringify(progress));
  }, [progress]);

  const value = useMemo<ProgressContextValue>(() => ({
    progress,
    recordAttempt: (input) => setProgress((current) => applyAttempt(current, input)),
    markStudied: (video) => setProgress((current) => markVideoStudied(current, video)),
    resetProgress: () => setProgress(EMPTY_PROGRESS),
  }), [progress]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) throw new Error("useProgress must be used inside ProgressProvider");
  return context;
}
