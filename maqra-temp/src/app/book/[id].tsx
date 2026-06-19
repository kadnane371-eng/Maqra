import React from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { Badge } from '../../components/ui/Badge';
import { ReadingProgressCard } from '../../components/book/ReadingProgressCard';
import { TimerCard } from '../../components/book/TimerCard';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';
import { Book } from '../../types/ui';

// Dummy data matching the dashboard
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

const STATUS_OPTIONS: { key: Book['status']; label: string }[] = [
  { key: 'reading', label: 'Reading' },
  { key: 'completed', label: 'Completed' },
  { key: 'want_to_read', label: 'Want to Read' },
];

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  // Find the book from our mock data
  const book = MOCK_BOOKS.find((b) => b.id === id);

  if (!book) {
    return (
      <View style={styles.notFound}>
        <Typography variant="h2">Book not found</Typography>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Typography variant="body" color={theme.colors.primary}>← Go back</Typography>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Cover header */}
      <View style={styles.header}>
        <View style={styles.coverWrapper}>
          {book.coverImage ? (
            <Image source={{ uri: book.coverImage }} style={styles.cover} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <Feather name="book" size={64} color={theme.colors.border} />
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title & author */}
        <View style={styles.titleSection}>
          <Typography variant="h1" style={styles.title}>{book.title}</Typography>
          <Typography variant="h3" color={theme.colors.textLight} style={styles.author}>
            {book.author}
          </Typography>

          <View style={styles.tagsRow}>
            <Badge label={book.language} backgroundColor={theme.colors.surface} />
          </View>
        </View>

        {/* Status selector */}
        <View style={styles.statusSelector}>
          {STATUS_OPTIONS.map((opt) => {
            const isActive = book.status === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[styles.statusOption, isActive && styles.statusOptionActive]}
              >
                <Typography
                  variant="label"
                  color={isActive ? theme.colors.surface : theme.colors.primary}
                >
                  {opt.label}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Progress card (only when reading) */}
        {book.status === 'reading' && (
          <ReadingProgressCard
            currentPage={book.currentPage}
            totalPages={book.totalPages}
          />
        )}

        {/* Timer card */}
        <TimerCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    height: 300,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: theme.borderRadius.xl,
    borderBottomRightRadius: theme.borderRadius.xl,
    paddingTop: 50,
  },
  coverWrapper: {
    width: 140,
    height: 210,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
    overflow: 'hidden',
  },
  cover: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: theme.spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    position: 'absolute',
    top: 50,
    right: theme.spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: theme.spacing.lg,
    marginTop: -20,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  title: {
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  author: {
    marginBottom: theme.spacing.md,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  statusSelector: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xs,
    marginBottom: theme.spacing.xl,
  },
  statusOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
  },
  statusOptionActive: {
    backgroundColor: theme.colors.primary,
  },
});
