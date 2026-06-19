import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { theme } from '../../lib/theme';

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  color = theme.colors.primary,
  backgroundColor = theme.colors.surface,
}) => {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Typography variant="label" color={color} style={styles.text}>
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
  },
});
