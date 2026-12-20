export interface Activity { date: string; xp: number; correct: number; attempts: number; solved: number; topic: string }
export interface StudiedVideo { videoId: string; title: string; topic: string }
export interface ProgressState {
  activities: Activity[];
  studied: StudiedVideo[];
}
export const EMPTY_PROGRESS: ProgressState = { activities: [], studied: [] };

export function localDay(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function applyAttempt(state: ProgressState, input: { xp: number; correct: boolean; solved?: boolean; topic: string; video?: StudiedVideo }, date = new Date()): ProgressState {
  const day = localDay(date);
  const activities = [...state.activities];
  const index = activities.findIndex((item) => item.date === day && item.topic === input.topic);
  const existing = activities[index];
  const nextActivity: Activity = {
    date: day, topic: input.topic,
    xp: (existing?.xp ?? 0) + Math.max(0, input.xp),
    correct: (existing?.correct ?? 0) + (input.correct ? 1 : 0),
    attempts: (existing?.attempts ?? 0) + 1,
    solved: (existing?.solved ?? 0) + (input.solved ? 1 : 0),
  };
  if (index >= 0) activities[index] = nextActivity; else activities.push(nextActivity);
  let studied = state.studied;
  if (input.video && !studied.some((item) => item.videoId === input.video?.videoId)) studied = [...studied, input.video];
  return { activities, studied };
}

export function markVideoStudied(state: ProgressState, video: StudiedVideo): ProgressState {
  if (state.studied.some((item) => item.videoId === video.videoId)) return state;
  return { ...state, studied: [...state.studied, video] };
}

export function totalXp(state: ProgressState): number {
  return state.activities.reduce((sum, item) => sum + item.xp, 0);
}

export function accuracyFor(activities: Activity[]): number {
  const attempts = activities.reduce((sum, item) => sum + item.attempts, 0);
  if (!attempts) return 0;
  const correct = activities.reduce((sum, item) => sum + item.correct, 0);
  return Math.round((correct / attempts) * 100);
}

export function currentStreak(activities: Activity[], now = new Date()): number {
  const days = new Set(activities.filter((item) => item.xp > 0).map((item) => item.date));
  let streak = 0;
  const cursor = new Date(now);
  if (!days.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(localDay(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function lastSevenDays(activities: Activity[], now = new Date()): { date: string; xp: number }[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const day = localDay(date);
    return { date: day, xp: activities.filter((item) => item.date === day).reduce((sum, item) => sum + item.xp, 0) };
  });
}

export function parseProgress(raw: string | null): ProgressState {
  if (!raw) return EMPTY_PROGRESS;
  try {
    const value = JSON.parse(raw) as ProgressState;
    if (!Array.isArray(value.activities) || !Array.isArray(value.studied)) return EMPTY_PROGRESS;
    return value;
  } catch {
    return EMPTY_PROGRESS;
  }
}
