import { create } from 'zustand';
import { Book, UserStats } from '../types/ui';
import { saveBooks, loadBooks, saveGoal, loadGoal, updateStreak } from '../lib/storage';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function calcProgress(currentPage: number, totalPages: number): number {
  if (!totalPages) return 0;
  return Math.min(100, Math.round((currentPage / totalPages) * 100));
}

function deriveStats(books: Book[], annualGoal: number, streakDays: number): UserStats {
  return {
    annualGoal,
    booksReadThisYear: books.filter((b) => b.status === 'completed').length,
    totalBooks: books.length,
    readingStreakDays: streakDays,
    totalPagesRead: books.reduce((sum, b) => sum + b.currentPage, 0),
  };
}

// ─── Store ────────────────────────────────────────────────────────────────────

interface LibraryState {
  books: Book[];
  stats: UserStats;
  isLoaded: boolean;

  // Actions
  loadFromStorage: () => Promise<void>;
  addBook: (book: Omit<Book, 'id' | 'progress'>) => void;
  updateBook: (id: string, data: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  updateStatus: (id: string, status: Book['status']) => void;
  updateProgress: (id: string, currentPage: number) => Promise<void>;
  setAnnualGoal: (goal: number) => void;
}

const DEFAULT_STATS: UserStats = {
  annualGoal: 24,
  booksReadThisYear: 0,
  totalBooks: 0,
  readingStreakDays: 0,
  totalPagesRead: 0,
};

export const useLibraryStore = create<LibraryState>((set, get) => ({
  books: [],
  stats: DEFAULT_STATS,
  isLoaded: false,

  // ── Load on startup ─────────────────────────────────────────────────────────
  loadFromStorage: async () => {
    const [books, annualGoal] = await Promise.all([loadBooks(), loadGoal()]);
    const stats = deriveStats(books, annualGoal, get().stats.readingStreakDays);
    set({ books, stats, isLoaded: true });
  },

  // ── Add a new book ──────────────────────────────────────────────────────────
  addBook: (bookData) => {
    const newBook: Book = {
      ...bookData,
      id: generateId(),
      progress: calcProgress(bookData.currentPage, bookData.totalPages),
    };
    const books = [...get().books, newBook];
    const stats = deriveStats(books, get().stats.annualGoal, get().stats.readingStreakDays);
    set({ books, stats });
    saveBooks(books);
  },

  // ── Update any book fields ──────────────────────────────────────────────────
  updateBook: (id, data) => {
    const books = get().books.map((b) => {
      if (b.id !== id) return b;
      const updated = { ...b, ...data };
      updated.progress = calcProgress(updated.currentPage, updated.totalPages);
      return updated;
    });
    const stats = deriveStats(books, get().stats.annualGoal, get().stats.readingStreakDays);
    set({ books, stats });
    saveBooks(books);
  },

  // ── Delete a book ───────────────────────────────────────────────────────────
  deleteBook: (id) => {
    const books = get().books.filter((b) => b.id !== id);
    const stats = deriveStats(books, get().stats.annualGoal, get().stats.readingStreakDays);
    set({ books, stats });
    saveBooks(books);
  },

  // ── Change reading status ───────────────────────────────────────────────────
  updateStatus: (id, status) => {
    const books = get().books.map((b) => {
      if (b.id !== id) return b;
      const updated = { ...b, status };
      if (status === 'completed') {
        updated.currentPage = b.totalPages;
        updated.progress = 100;
      }
      return updated;
    });
    const stats = deriveStats(books, get().stats.annualGoal, get().stats.readingStreakDays);
    set({ books, stats });
    saveBooks(books);
  },

  // ── Save reading progress + update streak ───────────────────────────────────
  updateProgress: async (id, currentPage) => {
    const book = get().books.find((b) => b.id === id);
    if (!book) return;

    const progress = calcProgress(currentPage, book.totalPages);
    const books = get().books.map((b) =>
      b.id === id ? { ...b, currentPage, progress } : b
    );
    await saveBooks(books);

    // Update streak
    const streakDays = await updateStreak();
    const stats = deriveStats(books, get().stats.annualGoal, streakDays);
    set({ books, stats });
  },

  // ── Set annual reading goal ─────────────────────────────────────────────────
  setAnnualGoal: (goal) => {
    const stats = deriveStats(get().books, goal, get().stats.readingStreakDays);
    set({ stats });
    saveGoal(goal);
  },
}));
