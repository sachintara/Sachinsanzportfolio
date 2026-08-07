import React from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useColors } from '@/hooks/useColors';
import { useColorScheme } from 'react-native';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
}

export function GlassCard({ children, style, intensity = 60 }: GlassCardProps) {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const glassColor = isDark ? 'rgba(20,20,40,0.55)' : 'rgba(255,255,255,0.55)';
  const borderColor = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.85)';

  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          styles.webCard,
          {
            backgroundColor: glassColor,
            borderColor,
            borderRadius: colors.radius,
          },
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView
      intensity={intensity}
      tint={isDark ? 'dark' : 'light'}
      style={[
        {
          borderWidth: 1,
          borderColor,
          borderRadius: colors.radius,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <View style={[StyleSheet.absoluteFill, { backgroundColor: glassColor }]} />
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  webCard: {
    borderWidth: 1,
  },
});
