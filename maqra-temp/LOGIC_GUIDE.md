# 📚 Maqra – Business Logic Implementation Guide

> This file describes **all the logic** you need to implement to make the Maqra UI fully functional.
> The UI is already complete. Your job is to wire the data and actions to each component.

---

## 🗂️ Project Structure (Logic Files to Create)

```
src/
├── store/
│   └── useLibraryStore.ts       ← Zustand global state (books + stats)
├── lib/
│   ├── storage.ts               ← AsyncStorage read/write helpers
│   └── timer.ts                 ← Reading timer logic
├── hooks/
│   ├── useTimer.ts              ← Timer hook (start/pause/stop/lap)
│   └── useLibrary.ts            ← Derived selectors (filtered books, stats)
```

---

## 1. 📦 Zustand Store — `src/store/useLibraryStore.ts`

### State shape
```ts
interface LibraryState {
  books: Book[];
  stats: UserStats;

  // Actions
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, data: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  updateStatus: (id: string, status: Book['status']) => void;
  updateProgress: (id: string, currentPage: number) => void;
  setAnnualGoal: (goal: number) => void;
  loadFromStorage: () => Promise<void>;
}
```

### Logic rules
- `addBook` → generate a unique `id` using `Date.now().toString()` or `uuid`
- `updateProgress(id, currentPage)` → also recalculate `progress = Math.round((currentPage / totalPages) * 100)`
- `updateStatus(id, 'completed')` → auto-set `progress = 100`, `currentPage = totalPages`
- After every mutation → call `storage.saveBooks(books)` to persist to AsyncStorage
- `loadFromStorage` → called once on app start to hydrate the store

### `UserStats` auto-calculation (derived from books)
```ts
stats = {
  annualGoal: 24,                   // stored separately in AsyncStorage
  booksReadThisYear: books.filter(b => b.status === 'completed').length,
  totalBooks: books.length,
  readingStreakDays: /* see section 4 */,
  totalPagesRead: books.reduce((sum, b) => sum + b.currentPage, 0),
}
```

---

## 2. 💾 AsyncStorage — `src/lib/storage.ts`

### Keys
```ts
const BOOKS_KEY = '@maqra:books';
const STATS_KEY = '@maqra:stats';
const STREAK_KEY = '@maqra:streak'; // { lastReadDate: string, days: number }
```

### Functions to implement
```ts
// Save all books to storage
export async function saveBooks(books: Book[]): Promise<void>

// Load all books from storage
export async function loadBooks(): Promise<Book[]>

// Save user stats (annualGoal, streak)
export async function saveStats(stats: Partial<UserStats>): Promise<void>

// Load user stats
export async function loadStats(): Promise<Partial<UserStats>>

// Save reading streak
export async function saveStreak(streak: { lastReadDate: string; days: number }): Promise<void>

// Load reading streak
export async function loadStreak(): Promise<{ lastReadDate: string; days: number } | null>
```

### Pattern
```ts
import AsyncStorage from '@react-native-async-storage/async-storage';

export async function saveBooks(books: Book[]) {
  await AsyncStorage.setItem(BOOKS_KEY, JSON.stringify(books));
}

export async function loadBooks(): Promise<Book[]> {
  const data = await AsyncStorage.getItem(BOOKS_KEY);
  return data ? JSON.parse(data) : [];
}
```

---

## 3. 🔌 Wire UI → Store

### 3.1 `DashboardScreen` — `src/app/(tabs)/index.tsx`

Replace mock data with store:
```ts
const books = useLibraryStore(state => state.books);
const stats = useLibraryStore(state => state.stats);
const loadFromStorage = useLibraryStore(state => state.loadFromStorage);

useEffect(() => {
  loadFromStorage(); // load once on mount
}, []);
```

**Search / Filter logic:**
```ts
const [query, setQuery] = useState('');
const [filter, setFilter] = useState<'all' | Book['status'] | Book['language']>('all');

const filteredBooks = books.filter(book => {
  const matchesQuery =
    book.title.toLowerCase().includes(query.toLowerCase()) ||
    book.author.toLowerCase().includes(query.toLowerCase());
  const matchesFilter =
    filter === 'all' ||
    book.status === filter ||
    book.language === filter;
  return matchesQuery && matchesFilter;
});
```

**Wire to `WelcomeHeader`:**
```tsx
<WelcomeHeader
  userName="Youssef"          // later: from user settings in AsyncStorage
  onSearch={setQuery}
  onFilter={setFilter}
  activeFilter={filter}
/>
```

**Wire to `BookCard`:**
```tsx
<BookCard book={item} onPress={() => router.push(`/book/${item.id}`)} />
```

**Annual Goal ProgressRing:**
```tsx
<ProgressRing progress={stats.booksReadThisYear / stats.annualGoal}>
  <Typography variant="h3">{Math.round((stats.booksReadThisYear / stats.annualGoal) * 100)}%</Typography>
</ProgressRing>
```

**"Add Book" button → navigate to an Add Book modal/screen:**
```tsx
<Button label="Add Book" onPress={() => router.push('/book/new')} />
```

---

### 3.2 `BookDetailsScreen` — `src/app/book/[id].tsx`

**Load book from store:**
```ts
const { id } = useLocalSearchParams();
const book = useLibraryStore(state => state.books.find(b => b.id === id));
const updateStatus = useLibraryStore(state => state.updateStatus);
```

**Status selector:**
```tsx
<TouchableOpacity onPress={() => updateStatus(id, 'reading')}>...</TouchableOpacity>
<TouchableOpacity onPress={() => updateStatus(id, 'completed')}>...</TouchableOpacity>
<TouchableOpacity onPress={() => updateStatus(id, 'want_to_read')}>...</TouchableOpacity>
```

**Wire to `ReadingProgressCard`:**
```tsx
<ReadingProgressCard
  currentPage={book.currentPage}
  totalPages={book.totalPages}
  onSave={(newPage) => updateProgress(id, newPage)}
/>
```

**Wire to `TimerCard`:**
```tsx
<TimerCard bookId={id} onSessionEnd={(seconds) => {
  // optional: record reading session in stats
}} />
```

---

### 3.3 `ReadingProgressCard` — `src/components/book/ReadingProgressCard.tsx`

Add these props and internal state:
```ts
interface ReadingProgressCardProps {
  currentPage: number;
  totalPages: number;
  onSave: (newPage: number) => void; // ← ADD THIS
}
```

Internal state:
```ts
const [localPage, setLocalPage] = useState(currentPage);
```

Wire buttons:
```tsx
// Minus button
onPress={() => setLocalPage(prev => Math.max(0, prev - 1))

// Plus button
onPress={() => setLocalPage(prev => Math.min(totalPages, prev + 1))

// TextInput
onChangeText={(text) => setLocalPage(Number(text) || 0)}

// Save button
onPress={() => onSave(localPage)}
```

---

### 3.4 `TimerCard` — `src/components/book/TimerCard.tsx`

Add these props:
```ts
interface TimerCardProps {
  onSessionEnd?: (durationSeconds: number) => void;
}
```

Use the `useTimer` hook (see section 4):
```ts
const { seconds, isRunning, start, pause, reset } = useTimer();

const displayTime = [
  Math.floor(seconds / 3600),
  Math.floor((seconds % 3600) / 60),
  seconds % 60,
].map(n => String(n).padStart(2, '0')).join(':');
```

Wire play/pause button:
```tsx
<TouchableOpacity onPress={isRunning ? pause : start}>
  <Feather name={isRunning ? 'pause' : 'play'} size={24} color={theme.colors.surface} />
</TouchableOpacity>
```

Wire reset button (long press or separate button):
```tsx
onLongPress={() => {
  reset();
  onSessionEnd?.(seconds);
}}
```

---

### 3.5 `WelcomeHeader` — `src/components/dashboard/WelcomeHeader.tsx`

Add these props:
```ts
interface WelcomeHeaderProps {
  userName: string;
  onSearch: (query: string) => void;    // ← ADD
  onFilter: (filter: string) => void;   // ← ADD
  activeFilter: string;                 // ← ADD
}
```

Wire search input:
```tsx
<TextInput onChangeText={onSearch} />
```

Wire filter chips (add `activeFilter` highlighting):
```tsx
const filters = ['all', 'reading', 'completed', 'want_to_read', 'AR', 'FR'];
filters.map(f => (
  <TouchableOpacity
    key={f}
    style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
    onPress={() => onFilter(f)}
  >
    <Typography ...>{f}</Typography>
  </TouchableOpacity>
))
```

---

### 3.6 `ProfileScreen` — `src/app/(tabs)/profile.tsx`

Load stats from store:
```ts
const stats = useLibraryStore(state => state.stats);
const books = useLibraryStore(state => state.books);
```

Wire to `GlobalStats`:
```tsx
<GlobalStats stats={stats} />
```

Wire to `StreakCard`:
```tsx
<StreakCard currentStreak={stats.readingStreakDays} />
```

**Annual Goal edit:**
```ts
const setAnnualGoal = useLibraryStore(state => state.setAnnualGoal);
// Show a TextInput or modal to update goal, then call:
setAnnualGoal(newGoal);
```

---

## 4. ⏱️ Timer Hook — `src/hooks/useTimer.ts`

```ts
import { useState, useRef, useEffect } from 'react';

export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = () => {
    if (isRunning) return;
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  const pause = () => {
    setIsRunning(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const reset = () => {
    pause();
    setSeconds(0);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { seconds, isRunning, start, pause, reset };
}
```

---

## 5. 🔥 Reading Streak Logic — `src/lib/storage.ts`

Add to storage:
```ts
export async function updateStreak(): Promise<number> {
  const stored = await loadStreak();
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  if (!stored) {
    await saveStreak({ lastReadDate: today, days: 1 });
    return 1;
  }

  const lastDate = new Date(stored.lastReadDate);
  const todayDate = new Date(today);
  const diff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

  if (diff === 0) return stored.days;           // already read today
  if (diff === 1) {
    const newStreak = stored.days + 1;
    await saveStreak({ lastReadDate: today, days: newStreak });
    return newStreak;
  }

  // streak broken
  await saveStreak({ lastReadDate: today, days: 1 });
  return 1;
}
```

**When to call `updateStreak`:**
- When the user saves reading progress (`onSave` in `ReadingProgressCard`)
- Or when a timer session ends

---

## 6. ➕ Add Book Screen — `src/app/book/new.tsx` (TO CREATE)

This screen doesn't exist yet. Create it with:
- `TextInput` for title, author
- Language picker: AR / FR / AMZ / EN
- Total pages input
- Cover image picker using `expo-image-picker`
- On submit → call `addBook(...)` from store

---

## 7. 📋 Summary Checklist

| Task | File | Done |
|------|------|------|
| Create Zustand store | `store/useLibraryStore.ts` | ☐ |
| Create AsyncStorage helpers | `lib/storage.ts` | ☐ |
| Create timer hook | `hooks/useTimer.ts` | ☐ |
| Wire Dashboard to store | `app/(tabs)/index.tsx` | ☐ |
| Wire BookDetails to store | `app/book/[id].tsx` | ☐ |
| Add `onSave` prop to ProgressCard | `components/book/ReadingProgressCard.tsx` | ☐ |
| Add timer logic to TimerCard | `components/book/TimerCard.tsx` | ☐ |
| Add filter props to WelcomeHeader | `components/dashboard/WelcomeHeader.tsx` | ☐ |
| Wire ProfileScreen to store | `app/(tabs)/profile.tsx` | ☐ |
| Implement streak logic | `lib/storage.ts` | ☐ |
| Create Add Book screen | `app/book/new.tsx` | ☐ |

---

> **Note:** Install dependencies before starting:
> ```bash
> npx expo install @react-native-async-storage/async-storage zustand expo-image-picker expo-haptics
> ```
