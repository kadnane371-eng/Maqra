import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '../ui/Card';
import { Typography } from '../ui/Typography';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTimer } from '../../hooks/useTimer';

interface TimerCardProps {
  onSessionEnd?: (durationSeconds: number) => void;
}

export const TimerCard: React.FC<TimerCardProps> = ({ onSessionEnd }) => {
  const { seconds, isRunning, displayTime, start, pause, reset } = useTimer();

  const handlePlayPause = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    isRunning ? pause() : start();
  };

  const handleReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSessionEnd?.(seconds);
    reset();
  };

  return (
    <Card variant="outline" style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Feather name="clock" size={20} color={theme.colors.secondary} style={styles.icon} />
          <Typography variant="h3">Reading Session</Typography>
        </View>
      </View>
      
      <View style={styles.timerDisplay}>
        <Typography variant="h1" style={styles.timeText}>{displayTime}</Typography>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.playButton} onPress={handlePlayPause}>
          <Feather name={isRunning ? 'pause' : 'play'} size={24} color={theme.colors.surface} />
        </TouchableOpacity>
        {seconds > 0 && !isRunning && (
          <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
            <Feather name="rotate-ccw" size={18} color={theme.colors.textLight} />
          </TouchableOpacity>
        )}
        <Typography variant="label" color={theme.colors.textLight} style={styles.hintText}>
          {isRunning ? 'Reading...' : seconds > 0 ? 'Paused — tap reset to save' : 'Start Timer'}
        </Typography>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    width: '100%',
    marginBottom: theme.spacing.md,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: theme.spacing.sm,
  },
  timerDisplay: {
    marginBottom: theme.spacing.lg,
  },
  timeText: {
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
  },
  controls: {
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  hintText: {
    textTransform: 'uppercase',
  },
});
