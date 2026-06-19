import React from 'react';
import { View, ViewProps, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { theme } from '../../lib/theme';

interface CardProps extends ViewProps {
  variant?: 'default' | 'elevated' | 'outline';
  padding?: keyof typeof theme.spacing;
  children: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  children,
  style,
  containerStyle,
  ...props
}) => {
  return (
    <View style={containerStyle}>
      <View
        style={[
          styles.card,
          { padding: theme.spacing[padding] },
          variant === 'elevated' && styles.elevated,
          variant === 'outline' && styles.outline,
          style,
        ]}
        {...props}
      >
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  elevated: {
    ...theme.shadows.md,
  },
  outline: {
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
