import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { WelcomeHeader } from '../../components/dashboard/WelcomeHeader';
import { BookCard } from '../../components/dashboard/BookCard';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { Typography } from '../../components/ui/Typography';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { theme } from '../../lib/theme';
import { Book } from '../../types/ui';
import { router } from 'expo-router';
import { useLibraryStore } from "../../store/useLibraryStore";

// Dummy data for presentation
const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Muqaddimah',
    author: 'Ibn Khaldun',
    coverImage: 'https://covers.openlibrary.org/b/id/8739161-L.jpg',
    language: 'AR',
    status: 'reading',
    progress: 45,
    currentPage: 250,
    totalPages: 555,
  },
  {
    id: '2',
    title: 'Le Passé Simple',
    author: 'Driss Chraïbi',
    coverImage: 'https://covers.openlibrary.org/b/id/10527843-L.jpg',
    language: 'FR',
    status: 'completed',
    progress: 100,
    currentPage: 280,
    totalPages: 280,
  },
  {
    id: '3',
    title: 'Thousand and One Nights',
    author: 'Anonymous',
    coverImage: 'https://covers.openlibrary.org/b/id/8739174-L.jpg',
    language: 'AR',
    status: 'want_to_read',
    progress: 0,
    currentPage: 0,
    totalPages: 400,
  },
  {
    id: '4',
    title: "L'Étranger",
    author: 'Albert Camus',
    coverImage: 'https://covers.openlibrary.org/b/id/8228686-L.jpg',
    language: 'FR',
    status: 'reading',
    progress: 70,
    currentPage: 105,
    totalPages: 150,
  },
];

export default function DashboardScreen() {
  const books = useLibraryStore((state) => state.books);
  const stats = useLibraryStore((state) => state.stats);
  console.log("BOOKS STORE =", books);
  const handleBookPress = (id: string) => {
    router.push(`/book/${id}`);
  };


  return (
    <View style={styles.container}>
      <WelcomeHeader userName="KHADIJA" />

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Card variant="elevated" padding="lg" style={styles.goalCard}>
              <View style={styles.goalContent}>
                <View style={styles.goalText}>
                  <Typography variant="h2">Annual Goal</Typography>
                  <Typography variant="body" color={theme.colors.textLight}>
                    You've read {stats.booksReadThisYear} out of {stats.annualGoal} books this year.
                  </Typography>
                </View>
                <ProgressRing
  progress={
    stats.annualGoal === 0
      ? 0
      : stats.booksReadThisYear / stats.annualGoal
  } size={80} strokeWidth={8}>
                  <Typography variant="h3" color={theme.colors.tertiary}>{Math.round(
  stats.annualGoal === 0
    ? 0
    : (stats.booksReadThisYear / stats.annualGoal) * 100
)}%</Typography>
                </ProgressRing>
              </View>
            </Card>

            <Typography variant="h2" style={styles.sectionTitle}>
              Your Library
            </Typography>
          </>
        }
        renderItem={({ item }) => (
          <BookCard book={item} onPress={() => handleBookPress(item.id)} />
        )}
      />

      <Button
        variant="primary"
        label="Add Book"
        style={styles.fab}
        onPress={() => router.push('/book/new')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  goalCard: {
    marginBottom: theme.spacing.xl,
  },
  goalContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalText: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
  },
  fab: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.lg,
    borderRadius: 28,
    width: 140,
    ...theme.shadows.md,
  },
});
