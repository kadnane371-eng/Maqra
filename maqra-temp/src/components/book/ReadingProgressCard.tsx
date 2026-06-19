import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Card } from '../ui/Card';
import { Typography } from '../ui/Typography';
import { Button } from '../ui/Button';
import { theme } from '../../lib/theme';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

interface ReadingProgressCardProps {
  currentPage: number;
  totalPages: number;
  onSave?: (newPage: number) => void;
}

export const ReadingProgressCard: React.FC<ReadingProgressCardProps> = ({
  currentPage,
  totalPages,
  onSave,
}) => {
  const [localPage, setLocalPage] = useState(currentPage);
  const percentage = Math.round((localPage / totalPages) * 100) || 0;

  return (
    <Card variant="elevated" style={styles.container}>
      <View style={styles.header}>
        <Typography variant="h3">Reading Progress</Typography>
        <Typography variant="h2" color={theme.colors.primary}>{percentage}%</Typography>
      </View>
      
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${percentage}%` }]} />
      </View>

      <View style={styles.inputSection}>
        <Typography variant="caption" color={theme.colors.textLight}>Update your current page:</Typography>
        <View style={styles.inputRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setLocalPage((p) => Math.max(0, p - 1));
            }}
          >
            <Feather name="minus" size={20} color={theme.colors.text} />
          </TouchableOpacity>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={String(localPage)}
              keyboardType="number-pad"
              onChangeText={(t) => {
                const n = parseInt(t, 10);
                if (!isNaN(n)) setLocalPage(Math.min(totalPages, Math.max(0, n)));
              }}
            />
            <Typography variant="caption" color={theme.colors.textLight} style={styles.totalText}>
              / {totalPages}
            </Typography>
          </View>
          
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setLocalPage((p) => Math.min(totalPages, p + 1));
            }}
          >
            <Feather name="plus" size={20} color={theme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>
      
      <Button
        label="Save Progress"
        variant="primary"
        style={styles.saveButton}
        onPress={() => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          onSave?.(localPage);
        }}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    marginBottom: theme.spacing.lg,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  inputSection: {
    alignItems: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
    marginHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xs,
  },
  input: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    textAlign: 'center',
    minWidth: 50,
  },
  totalText: {
    fontSize: 18,
    marginLeft: theme.spacing.xs,
  },
  saveButton: {
    width: '100%',
  },
});
