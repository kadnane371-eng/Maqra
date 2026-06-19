import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { Typography } from '../ui/Typography';
import { UserStats } from '../../types/ui';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';

interface GlobalStatsProps {
  stats: UserStats;
}

export const GlobalStats: React.FC<GlobalStatsProps> = ({ stats }) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Card variant="outline" padding="sm" style={styles.statCard}>
          <Feather name="book-open" size={20} color={theme.colors.primary} style={styles.icon} />
          <Typography variant="h2">{stats.totalBooks}</Typography>
          <Typography variant="caption" color={theme.colors.textLight}>Total Books</Typography>
        </Card>
        
        <Card variant="outline" padding="sm" style={styles.statCard}>
          <Feather name="target" size={20} color={theme.colors.tertiary} style={styles.icon} />
          <Typography variant="h2">{stats.booksReadThisYear}</Typography>
          <Typography variant="caption" color={theme.colors.textLight}>This Year</Typography>
        </Card>
      </View>

      <View style={styles.row}>
        <Card variant="outline" padding="sm" style={styles.statCard}>
          <Feather name="file-text" size={20} color={theme.colors.secondary} style={styles.icon} />
          <Typography variant="h2">{stats.totalPagesRead}</Typography>
          <Typography variant="caption" color={theme.colors.textLight}>Pages Read</Typography>
        </Card>
        
        <Card variant="outline" padding="sm" style={styles.statCard}>
          <Feather name="bar-chart-2" size={20} color={theme.colors.text} style={styles.icon} />
          <Typography variant="h2">{stats.annualGoal}</Typography>
          <Typography variant="caption" color={theme.colors.textLight}>Annual Goal</Typography>
        </Card>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    marginHorizontal: theme.spacing.xs,
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
  },
  icon: {
    marginBottom: theme.spacing.sm,
  },
});
