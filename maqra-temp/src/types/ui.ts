export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage?: string;
  language: 'AR' | 'FR' | 'AMZ' | 'EN';
  status: 'reading' | 'completed' | 'want_to_read';
  progress: number; // percentage 0-100
  currentPage: number;
  totalPages: number;
}

export interface UserStats {
  annualGoal: number;
  booksReadThisYear: number;
  totalBooks: number;
  readingStreakDays: number;
  totalPagesRead: number;
}
