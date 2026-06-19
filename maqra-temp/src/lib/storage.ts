import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book, UserStats } from '../types/ui';

const BOOKS_KEY = '@maqra:books';
const GOAL_KEY = '@maqra:annual_goal';
const STREAK_KEY = '@maqra:streak';

// ─── Books ──────────────────────────────────────────────────────────────────

export async function saveBooks(books: Book[]): Promise<void> {
  await AsyncStorage.setItem(BOOKS_KEY, JSON.stringify(books));
}

export async function loadBooks(): Promise<Book[]> {
  const data = await AsyncStorage.getItem(BOOKS_KEY);
  return data ? JSON.parse(data) : [];
}

// ─── Annual Goal ─────────────────────────────────────────────────────────────

export async function saveGoal(goal: number): Promise<void> {
  await AsyncStorage.setItem(GOAL_KEY, String(goal));
}

export async function loadGoal(): Promise<number> {
  const data = await AsyncStorage.getItem(GOAL_KEY);
  return data ? Number(data) : 24; // default 24 books/year
}

// ─── Reading Streak ───────────────────────────────────────────────────────────

interface StreakData {
  lastReadDate: string; // YYYY-MM-DD
  days: number;
}

export async function loadStreak(): Promise<StreakData | null> {
  const data = await AsyncStorage.getItem(STREAK_KEY);
  return data ? JSON.parse(data) : null;
}

export async function saveStreak(streak: StreakData): Promise<void> {
  await AsyncStorage.setItem(STREAK_KEY, JSON.stringify(streak));
}

/**
 * Call this every time the user saves reading progress.
 * Returns the new streak count.
 */
export async function updateStreak(): Promise<number> {
  const stored = await loadStreak();
  const today = new Date().toISOString().split('T')[0];

  if (!stored) {
    await saveStreak({ lastReadDate: today, days: 1 });
    return 1;
  }

  const lastDate = new Date(stored.lastReadDate);
  const todayDate = new Date(today);
  const diffMs = todayDate.getTime() - lastDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return stored.days; // already read today
  if (diffDays === 1) {
    const newDays = stored.days + 1;
    await saveStreak({ lastReadDate: today, days: newDays });
    return newDays;
  }

  // streak broken
  await saveStreak({ lastReadDate: today, days: 1 });
  return 1;
}
