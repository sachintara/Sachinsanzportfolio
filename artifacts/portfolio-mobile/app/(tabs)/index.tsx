import React from 'react';
import {
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useTheme } from '@/contexts/ThemeContext';
import { AnimatedOrb } from '@/components/AnimatedOrb';
import { SACHIN_EMAIL } from '@workspace/content';

export default function HomeScreen() {
  const colors = useColors();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated gradient orbs */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <AnimatedOrb
          color={isDark ? 'rgba(107,107,219,0.18)' : 'rgba(107,107,219,0.22)'}
          size={360}
          top={-60}
          left={-40}
          duration={40000}
          range={30}
        />
        <AnimatedOrb
          color={isDark ? 'rgba(212,160,192,0.12)' : 'rgba(212,160,192,0.15)'}
          size={280}
          top={80}
          right={-80}
          duration={55000}
          range={24}
        />
        <AnimatedOrb
          color={isDark ? 'rgba(160,196,184,0.10)' : 'rgba(160,196,184,0.12)'}
          size={320}
          bottom={120}
          left={20}
          duration={70000}
          range={20}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: 24, paddingBottom: bottomPad + 100 },
        ]}
      >
        {/* ── Hero ── */}
        <View style={styles.hero}>
          {/* Badge */}
          <View style={[styles.badge, { borderColor: colors.border }]}>
            <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
              PRODUCT DESIGNER
            </Text>
          </View>

          <Text style={[styles.heroName, { color: colors.foreground }]}>
            Hi, I'm Sachin.{'\n'}
            <Text style={{ color: colors.primary }}>I design with purpose.</Text>
          </Text>

          <Text style={[styles.heroBio, { color: colors.mutedForeground }]}>
            8 years of building digital products that feel right to the people
            who use them — across mobile, enterprise, AI, and beyond.
          </Text>

          {/* CTA buttons */}
          <View style={styles.ctaRow}>
            <TouchableOpacity
              testID="btn-view-work"
              activeOpacity={0.8}
              style={[styles.btnPrimary, { backgroundColor: colors.foreground }]}
              onPress={() => router.push('/(tabs)/work')}
            >
              <Text style={[styles.btnPrimaryText, { color: colors.primaryForeground }]}>
                View My Work
              </Text>
              <Feather name="arrow-right" size={15} color={colors.primaryForeground} />
            </TouchableOpacity>

            <TouchableOpacity
              testID="btn-about"
              activeOpacity={0.8}
              style={[
                styles.btnSecondary,
                {
                  borderColor: colors.border,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.5)',
                },
              ]}
              onPress={() => router.push('/(tabs)/about')}
            >
              <Feather name="user" size={15} color={colors.foreground} />
            </TouchableOpacity>

            <TouchableOpacity
              testID="btn-connect"
              activeOpacity={0.8}
              style={[
                styles.btnSecondary,
                {
                  borderColor: colors.border,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.5)',
                },
              ]}
              onPress={() => Linking.openURL(`mailto:${SACHIN_EMAIL}`)}
            >
              <Feather name="mail" size={15} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },

  hero: {
    gap: 0,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 24,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
  },
  heroName: {
    fontSize: 36,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.8,
    lineHeight: 44,
    marginBottom: 16,
  },
  heroBio: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 100,
  },
  btnPrimaryText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  btnSecondary: {
    width: 46,
    height: 46,
    borderRadius: 100,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
