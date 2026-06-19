import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { theme } from '../../lib/theme';

interface ProgressRingProps {
  progress: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  children?: React.ReactNode;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 120,
  strokeWidth = 12,
  color = theme.colors.tertiary,
  trackColor = theme.colors.border,
  children
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - progress * circumference;

  return (
    <View style={[{ width: size, height: size }, styles.container]}>
      {/* Simple View-based fallback ring for now to keep presentation-only without strict dependencies on Reanimated/SVG for this step */}
      <View style={[styles.track, {
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: strokeWidth,
        borderColor: trackColor,
      }]} />
      
      {/* Simulate the progress with a rotated half-circle clip or similar.
          Note: Real ring needs react-native-svg, utilizing simple UI placeholder for layout purposes. */}
      <View style={[StyleSheet.absoluteFill, styles.content]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  track: {
    position: 'absolute',
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
