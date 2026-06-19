import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Typography } from '../ui/Typography';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Book } from '../../types/ui';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';

interface BookCardProps {
  book: Book;
  onPress?: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const getStatusColor = (status: Book['status']) => {
    switch (status) {
      case 'completed': return theme.colors.tertiary;
      case 'reading': return theme.colors.primary;
      case 'want_to_read': return theme.colors.secondary;
      default: return theme.colors.textLight;
    }
  };

  const getStatusLabel = (status: Book['status']) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'reading': return 'Reading';
      case 'want_to_read': return 'Want to Read';
      default: return status;
    }
  };

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <Card variant="outline" padding="sm" style={styles.container}>
        <View style={styles.imageContainer}>
          {book.coverImage ? (
            <Image source={{ uri: book.coverImage }} style={styles.cover} />
          ) : (
            <View style={styles.coverPlaceholder}>
              <Feather name="book" size={24} color={theme.colors.border} />
            </View>
          )}
        </View>
        
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Badge label={book.language} backgroundColor={theme.colors.border} color={theme.colors.text} />
            <Badge label={getStatusLabel(book.status)} backgroundColor={theme.colors.surface} color={getStatusColor(book.status)} />
          </View>
          
          <Typography variant="h3" numberOfLines={2} style={styles.title}>
            {book.title}
          </Typography>
          <Typography variant="caption" color={theme.colors.textLight} style={styles.author}>
            {book.author}
          </Typography>
          
          {book.status === 'reading' && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${book.progress}%` }]} />
              </View>
              <Typography variant="label" color={theme.colors.textLight} style={styles.progressText}>
                {Math.round(book.progress)}%
              </Typography>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  imageContainer: {
    width: 80,
    height: 120,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
    marginRight: theme.spacing.md,
  },
  cover: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xs,
  },
  title: {
    marginBottom: theme.spacing.xs,
  },
  author: {
    marginBottom: theme.spacing.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 'auto',
  },
  progressBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    marginRight: theme.spacing.sm,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },
  progressText: {
    minWidth: 30,
  },
});
