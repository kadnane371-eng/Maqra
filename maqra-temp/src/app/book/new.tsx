import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';
import { useLibraryStore } from '../../store/useLibraryStore';
import { Book } from '../../types/ui';
import * as Haptics from 'expo-haptics';

const LANGUAGES: Book['language'][] = ['AR', 'FR', 'EN', 'AMZ'];
const LANGUAGE_LABELS: Record<Book['language'], string> = {
  AR: 'العربية',
  FR: 'Français',
  EN: 'English',
  AMZ: 'ⵜⴰⵎⴰⵣⵉⵖⵜ',
};

const STATUSES: { key: Book['status']; label: string }[] = [
  { key: 'want_to_read', label: 'Want to Read' },
  { key: 'reading', label: 'Reading' },
  { key: 'completed', label: 'Completed' },
];

export default function NewBookScreen() {
  const addBook = useLibraryStore((state) => state.addBook);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [totalPages, setTotalPages] = useState('');
  const [currentPage, setCurrentPage] = useState('0');
  const [language, setLanguage] = useState<Book['language']>('AR');
  const [status, setStatus] = useState<Book['status']>('want_to_read');
  const [coverImage, setCoverImage] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a book title.');
      return;
    }
    if (!totalPages || isNaN(Number(totalPages)) || Number(totalPages) <= 0) {
      Alert.alert('Invalid pages', 'Please enter the total number of pages.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  
    console.log("SAVE CLICKED");
    addBook({
      title: title.trim(),
      author: author.trim(),
      language,
      status,
      currentPage: Number(currentPage) || 0,
      totalPages: Number(totalPages),
      coverImage: coverImage.trim() || undefined,
      
    });

    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Feather name="x" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Typography variant="h2" style={styles.headerTitle}>Add a Book</Typography>
        </View>

        <View style={styles.body}>
          {/* Title */}
          <Card variant="outline" padding="md" style={styles.fieldCard}>
            <Typography variant="label" color={theme.colors.textLight} style={styles.label}>
              Book Title *
            </Typography>
            <TextInput
              style={styles.input}
              placeholder="e.g. The Alchemist"
              placeholderTextColor={theme.colors.textLight}
              value={title}
              onChangeText={setTitle}
            />
          </Card>

          {/* Author */}
          <Card variant="outline" padding="md" style={styles.fieldCard}>
            <Typography variant="label" color={theme.colors.textLight} style={styles.label}>
              Author
            </Typography>
            <TextInput
              style={styles.input}
              placeholder="e.g. Paulo Coelho"
              placeholderTextColor={theme.colors.textLight}
              value={author}
              onChangeText={setAuthor}
            />
          </Card>

          {/* Cover image URL */}
          <Card variant="outline" padding="md" style={styles.fieldCard}>
            <Typography variant="label" color={theme.colors.textLight} style={styles.label}>
              Cover Image URL (optional)
            </Typography>
            <TextInput
              style={styles.input}
              placeholder="https://covers.openlibrary.org/..."
              placeholderTextColor={theme.colors.textLight}
              value={coverImage}
              onChangeText={setCoverImage}
              autoCapitalize="none"
              keyboardType="url"
            />
          </Card>

          {/* Pages */}
          <View style={styles.row}>
            <Card variant="outline" padding="md" style={[styles.fieldCard, styles.halfCard]}>
              <Typography variant="label" color={theme.colors.textLight} style={styles.label}>
                Total Pages *
              </Typography>
              <TextInput
                style={styles.input}
                placeholder="350"
                placeholderTextColor={theme.colors.textLight}
                value={totalPages}
                onChangeText={setTotalPages}
                keyboardType="number-pad"
              />
            </Card>
            <Card variant="outline" padding="md" style={[styles.fieldCard, styles.halfCard]}>
              <Typography variant="label" color={theme.colors.textLight} style={styles.label}>
                Current Page
              </Typography>
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor={theme.colors.textLight}
                value={currentPage}
                onChangeText={setCurrentPage}
                keyboardType="number-pad"
              />
            </Card>
          </View>

          {/* Language */}
          <Typography variant="label" color={theme.colors.textLight} style={styles.sectionLabel}>
            Language
          </Typography>
          <View style={styles.chipRow}>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[styles.chip, language === lang && styles.chipActive]}
                onPress={() => setLanguage(lang)}
              >
                <Typography
                  variant="label"
                  color={language === lang ? theme.colors.surface : theme.colors.text}
                >
                  {LANGUAGE_LABELS[lang]}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>

          {/* Status */}
          <Typography variant="label" color={theme.colors.textLight} style={styles.sectionLabel}>
            Reading Status
          </Typography>
          <View style={styles.statusRow}>
            {STATUSES.map((s) => (
              <TouchableOpacity
                key={s.key}
                style={[styles.statusChip, status === s.key && styles.statusChipActive]}
                onPress={() => setStatus(s.key)}
              >
                <Typography
                  variant="label"
                  color={status === s.key ? theme.colors.surface : theme.colors.primary}
                >
                  {s.label}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>

          <Button
            variant="primary"
            label="Save Book"
            style={styles.saveButton}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    gap: theme.spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
  },
  body: {
    padding: theme.spacing.lg,
  },
  fieldCard: {
    marginBottom: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: 0.8,
  },
  input: {
    fontSize: 16,
    color: theme.colors.text,
    paddingVertical: theme.spacing.xs,
  },
  row: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  halfCard: {
    flex: 1,
  },
  sectionLabel: {
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: 0.8,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  statusRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xs,
    marginBottom: theme.spacing.xl,
  },
  statusChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
  },
  statusChipActive: {
    backgroundColor: theme.colors.primary,
  },
  saveButton: {
    marginTop: theme.spacing.md,
  },
});
