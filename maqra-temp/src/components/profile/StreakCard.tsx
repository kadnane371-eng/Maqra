import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { Typography } from '../ui/Typography';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';

interface StreakCardProps {
  currentStreak: number;
}

export const StreakCard: React.FC<StreakCardProps> = ({ currentStreak }) => {
  // Simple UI placeholder for days of week
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const activeDays = [true, true, true, false, false, false, false]; // Mock data

  return (
    <Card variant="elevated" style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Feather name="zap" size={24} color={theme.colors.secondary} />
          <View style={styles.titleTextContainer}>
            <Typography variant="h2">{currentStreak} Day Streak</Typography>
            <Typography variant="caption" color={theme.colors.textLight}>Keep it up!</Typography>
          </View>
        </View>
      </View>

      <View style={styles.daysRow}>
        {days.map((day, index) => {
          const isActive = activeDays[index];
          return (
            <View key={index} style={styles.dayContainer}>
              <View style={[styles.circle, isActive && styles.circleActive]}>
                {isActive && <Feather name="check" size={14} color={theme.colors.surface} />}
              </View>
              <Typography variant="label" color={isActive ? theme.colors.text : theme.colors.textLight}>
                {day}
              </Typography>
            </View>
          );
        })}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleTextContainer: {
    marginLeft: theme.spacing.md,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.sm,
  },
  dayContainer: {
    alignItems: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  circleActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
});
