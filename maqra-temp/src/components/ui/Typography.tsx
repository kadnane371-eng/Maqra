import React from 'react';
import { Text, TextProps, StyleSheet, I18nManager } from 'react-native';
import { theme } from '../../lib/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
  color?: string;
  align?: 'left' | 'center' | 'right';
  weight?: 'normal' | '500' | 'bold';
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  color = theme.colors.text,
  align,
  weight,
  style,
  children,
  ...props
}) => {
  const isRTL = I18nManager.isRTL;
  
  return (
    <Text
      style={[
        styles.base,
        styles[variant],
        { color },
        weight && { fontWeight: weight },
        align && { textAlign: align },
        // Simple RTL override if explicit align isn't provided
        !align && isRTL && { textAlign: 'right' },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: 'System', // Replace with custom font if added later
  },
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textLight,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
