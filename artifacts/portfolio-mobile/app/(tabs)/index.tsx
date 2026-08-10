import React from 'react';
import {
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  useAnimatedRef,
  useScrollViewOffset,
} from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useTheme } from '@/contexts/ThemeContext';
import { AnimatedOrb } from '@/components/AnimatedOrb';
import { GlassCard } from '@/components/GlassCard';
import { ScrollRevealView } from '@/components/ScrollRevealView';
import { SACHIN_EMAIL } from '@workspace/content';

const experienceTiles = [
  {
    icon: 'layers' as const,
    title: 'End-to-End Design',
    desc: 'From early-stage research and strategy through to production-ready UI.',
  },
  {
    icon: 'cpu' as const,
    title: 'AI-Augmented Work',
    desc: 'I design, prototype, and build with AI tools — moving from idea to real, fast.',
  },
  {
    icon: 'briefcase' as const,
    title: 'Enterprise & Scale',
    desc: 'Deep experience shipping complex B2B products used by thousands of teams.',
  },
  {
    icon: 'smartphone' as const,
    title: 'Mobile-First Thinking',
    desc: 'Built native and hybrid apps across consumer and business contexts.',
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useScrollViewOffset(scrollRef);

  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const tileBackground = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.65)';
  const tileBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(200,200,230,0.6)';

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

      <Animated.ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={32}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: 32, paddingBottom: bottomPad + 100 },
        ]}
      >
        {/* ── Hero ── */}
        <View style={styles.hero}>
          {/* Eyebrow badge */}
          <View style={[styles.badge, { borderColor: colors.border }]}>
            <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
              SENIOR PRODUCT DESIGNER · 6+ YEARS
            </Text>
          </View>

          {/* Philosophy line */}
          <Text style={[styles.philosophy, { color: colors.foreground }]}>
            I design products that earn trust — and drive the business forward.
          </Text>

          {/* Two-paragraph intro */}
          <Text style={[styles.heroBio, { color: colors.mutedForeground }]}>
            I'm Sachin — a Senior Product Designer with 6+ years turning complex
            problems into products people actually want to use. My work spans
            enterprise platforms, mobile apps, and AI-powered tools across two
            companies.
          </Text>
          <Text style={[styles.heroBio, { color: colors.mutedForeground, marginTop: 10 }]}>
            I specialise in end-to-end design: shaping early strategy, running
            user research, and shipping polished production interfaces. These
            days I also work closely with AI — it's part of how I design,
            prototype, and build.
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

        {/* ── Experience Tiles ── */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.tilesSection}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
              WHAT I BRING
            </Text>
            <View style={styles.tilesGrid}>
              {experienceTiles.map((tile) => (
                <View
                  key={tile.title}
                  style={[
                    styles.tile,
                    {
                      backgroundColor: tileBackground,
                      borderColor: tileBorder,
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.tileIconWrap,
                      {
                        backgroundColor: isDark
                          ? 'rgba(136,136,238,0.15)'
                          : 'rgba(107,107,219,0.10)',
                      },
                    ]}
                  >
                    <Feather name={tile.icon} size={18} color={colors.primary} />
                  </View>
                  <Text style={[styles.tileTitle, { color: colors.foreground }]}>
                    {tile.title}
                  </Text>
                  <Text style={[styles.tileDesc, { color: colors.mutedForeground }]}>
                    {tile.desc}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollRevealView>

        {/* ── Pull Quote ── */}
        <ScrollRevealView scrollY={scrollY}>
          <GlassCard
            style={{
              ...styles.pullQuoteCard,
              borderColor: isDark ? 'rgba(136,136,238,0.2)' : 'rgba(107,107,219,0.15)',
            }}
            intensity={isDark ? 40 : 60}
          >
            <Text style={[styles.pullQuoteMark, { color: colors.primary }]}>"</Text>
            <Text style={[styles.pullQuoteText, { color: colors.foreground }]}>
              Good design is what happens when you care about the person on the
              other side of the screen — and hold yourself accountable to the
              business at the same time.
            </Text>
            <Text style={[styles.pullQuoteAttrib, { color: colors.mutedForeground }]}>
              — Sachin
            </Text>
          </GlassCard>
        </ScrollRevealView>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: 20,
    gap: 36,
    flexGrow: 1,
  },

  // Hero
  hero: {
    gap: 0,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 22,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.8,
  },
  philosophy: {
    fontSize: 28,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.6,
    lineHeight: 36,
    marginBottom: 18,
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
    marginTop: 26,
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

  // Experience tiles
  tilesSection: {
    gap: 14,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
  },
  tilesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  tile: {
    width: '47.5%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 10,
  },

  tileIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileTitle: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  tileDesc: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },

  // Pull quote
  pullQuoteCard: {
    padding: 24,
    gap: 8,
  },
  pullQuoteMark: {
    fontSize: 48,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 44,
    marginBottom: -4,
  },
  pullQuoteText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    lineHeight: 26,
    fontStyle: 'italic',
  },
  pullQuoteAttrib: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 0.5,
    marginTop: 4,
  },
});
