import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TextInput,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Typography } from '../../components/ui/Typography';
import { StreakCard } from '../../components/profile/StreakCard';
import { GlobalStats } from '../../components/profile/GlobalStats';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';
import { useLibraryStore } from '../../store/useLibraryStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export default function ProfileScreen() {
  const books = useLibraryStore((state) => state.books);
  const stats = useLibraryStore((state) => state.stats);
  const setAnnualGoal = useLibraryStore((state) => state.setAnnualGoal);

  // Goal editor modal
  const [goalModalVisible, setGoalModalVisible] = useState(false);
  const [goalInput, setGoalInput] = useState(String(stats.annualGoal));

  // Recent activity: last 3 completed or in-progress books
  const recentBooks = [...books]
    .filter((b) => b.status === 'completed' || b.status === 'reading')
    .slice(0, 3);

  const handleSaveGoal = () => {
    const val = parseInt(goalInput, 10);
    if (!isNaN(val) && val > 0) {
      setAnnualGoal(val);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setGoalModalVisible(false);
  };

  const handleDeleteAll = () => {
    Alert.alert(
      'Delete All Data',
      'This will erase your entire library and stats. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Everything',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            // Reset store manually by reloading
            useLibraryStore.setState({
              books: [],
              stats: {
                annualGoal: 24,
                booksReadThisYear: 0,
                totalBooks: 0,
                readingStreakDays: 0,
                totalPagesRead: 0,
              },
            });
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Feather name="user" size={48} color={theme.colors.primary} />
        </View>
        <Typography variant="h1" style={styles.name}>KHADIJA</Typography>
        <Typography variant="body" color={theme.colors.textLight}>Rabat, Morocco 🇲🇦</Typography>
      </View>

      <View style={styles.content}>
        {/* Live Stats */}
        <View style={styles.sectionHeader}>
          <Typography variant="h2">Overview</Typography>
        </View>
        <GlobalStats stats={stats} />

        {/* Streak */}
        <StreakCard currentStreak={stats.readingStreakDays} />

        {/* Annual Goal Card */}
        <Card variant="elevated" padding="lg" style={styles.goalCard}>
          <View style={styles.goalRow}>
            <View style={styles.goalText}>
              <Typography variant="h3">Annual Reading Goal</Typography>
              <Typography variant="body" color={theme.colors.textLight}>
                {stats.booksReadThisYear} / {stats.annualGoal} books completed
              </Typography>
            </View>
            <TouchableOpacity
              style={styles.editGoalButton}
              onPress={() => {
                setGoalInput(String(stats.annualGoal));
                setGoalModalVisible(true);
              }}
            >
              <Feather name="edit-2" size={18} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Progress bar */}
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${Math.min(
                    100,
                    Math.round((stats.booksReadThisYear / stats.annualGoal) * 100)
                  )}%`,
                },
              ]}
            />
          </View>
        </Card>

        {/* Recent Activity */}
        <Typography variant="h2" style={styles.sectionTitle}>Recent Activity</Typography>
        {recentBooks.length === 0 ? (
          <Card variant="outline" padding="lg" style={styles.emptyCard}>
            <Typography variant="body" color={theme.colors.textLight}>
              No activity yet. Start reading!
            </Typography>
          </Card>
        ) : (
          <Card variant="outline" padding="md" style={styles.historyCard}>
            {recentBooks.map((book, i) => (
              <View
                key={book.id}
                style={[
                  styles.historyItem,
                  i === recentBooks.length - 1 && styles.historyItemLast,
                ]}
              >
                <View style={styles.historyIcon}>
                  <Feather
                    name={book.status === 'completed' ? 'check-circle' : 'book-open'}
                    size={24}
                    color={
                      book.status === 'completed'
                        ? theme.colors.tertiary
                        : theme.colors.primary
                    }
                  />
                </View>
                <View style={styles.historyText}>
                  <Typography variant="body" numberOfLines={1}>
                    {book.status === 'completed'
                      ? `Finished "${book.title}"`
                      : `Reading "${book.title}"`}
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textLight}>
                    {book.progress}% complete · p.{book.currentPage}/{book.totalPages}
                  </Typography>
                </View>
              </View>
            ))}
          </Card>
        )}

        <Button
          variant="ghost"
          label="Delete All Data"
          style={styles.deleteButton}
          onPress={handleDeleteAll}
        />
      </View>

      {/* Goal Edit Modal */}
      <Modal
        visible={goalModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setGoalModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Card variant="elevated" padding="lg" style={styles.modalCard}>
            <Typography variant="h2" style={{ marginBottom: theme.spacing.sm }}>
              Set Annual Goal
            </Typography>
            <Typography variant="body" color={theme.colors.textLight} style={{ marginBottom: theme.spacing.lg }}>
              How many books do you want to read this year?
            </Typography>
            <TextInput
              style={styles.goalInput}
              value={goalInput}
              onChangeText={setGoalInput}
              keyboardType="number-pad"
              autoFocus
            />
            <View style={styles.modalButtons}>
              <Button
                variant="ghost"
                label="Cancel"
                onPress={() => setGoalModalVisible(false)}
                style={{ flex: 1 }}
              />
              <Button
                variant="primary"
                label="Save"
                onPress={handleSaveGoal}
                style={{ flex: 1 }}
              />
            </View>
          </Card>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
    paddingTop: 60,
    backgroundColor: theme.colors.surface,
    borderBottomLeftRadius: theme.borderRadius.lg,
    borderBottomRightRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  avatarContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  name: {
    marginBottom: theme.spacing.xs,
  },
  content: {
    padding: theme.spacing.lg,
  },
  sectionHeader: {
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  goalCard: {
    marginBottom: theme.spacing.xl,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  goalText: {
    flex: 1,
  },
  editGoalButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  historyCard: {
    marginBottom: theme.spacing.xl,
  },
  emptyCard: {
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  historyItemLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  historyIcon: {
    marginRight: theme.spacing.md,
  },
  historyText: {
    flex: 1,
  },
  deleteButton: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.xxl,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  modalCard: {
    width: '100%',
  },
  goalInput: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
});
