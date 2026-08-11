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
import { DeepBlueHeroBg } from '@/components/DeepBlueHeroBg';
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
  // Extra top padding inside the hero card so content clears the status bar
  const heroTopPad = (Platform.OS === 'web' ? 24 : insets.top) + 24;

  const tileBackground = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.65)';
  const tileBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(200,200,230,0.6)';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Background orbs only for the below-hero content area */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <AnimatedOrb
          color={isDark ? 'rgba(107,107,219,0.12)' : 'rgba(107,107,219,0.14)'}
          size={320}
          bottom={200}
          left={-40}
          duration={40000}
          range={24}
        />
        <AnimatedOrb
          color={isDark ? 'rgba(160,196,184,0.08)' : 'rgba(160,196,184,0.10)'}
          size={280}
          bottom={60}
          right={-60}
          duration={55000}
          range={18}
        />
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={32}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: bottomPad + 100 },
        ]}
      >
        {/* ── Hero ── */}
        {/* Negative horizontal margin bleeds the deep-blue bg to screen edges */}
        <View style={styles.heroWrapper}>
          {/* Deep-blue animated background */}
          <DeepBlueHeroBg />

          {/* White glass card floats on top */}
          <View style={[styles.heroCard, { marginTop: heroTopPad }]}>
            {/* Eyebrow badge */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                SENIOR PRODUCT DESIGNER · 6+ YEARS
              </Text>
            </View>

            {/* Headline */}
            <Text style={styles.headline}>
              Hi, I'm Sachin.
            </Text>

            {/* Intro */}
            <Text style={styles.heroBio}>
              A product designer with 6+ years designing end-to-end experiences.
              These days I work closely with AI — it's part of how I design,
              prototype, and build. I like working this way. It lets me move
              from thinking to something real, fast.
            </Text>

            {/* CTA buttons */}
            <View style={styles.ctaRow}>
              <TouchableOpacity
                testID="btn-view-work"
                activeOpacity={0.8}
                style={styles.btnPrimary}
                onPress={() => router.push('/(tabs)/work')}
              >
                <Text style={styles.btnPrimaryText}>View My Work</Text>
                <Feather name="arrow-right" size={15} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity
                testID="btn-about"
                activeOpacity={0.8}
                style={styles.btnSecondary}
                onPress={() => router.push('/(tabs)/about')}
              >
                <Feather name="user" size={15} color="#1a1a3a" />
              </TouchableOpacity>

              <TouchableOpacity
                testID="btn-connect"
                activeOpacity={0.8}
                style={styles.btnSecondary}
                onPress={() => Linking.openURL(`mailto:${SACHIN_EMAIL}`)}
              >
                <Feather name="mail" size={15} color="#1a1a3a" />
              </TouchableOpacity>
            </View>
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
    gap: 36,
    flexGrow: 1,
  },

  // Hero wrapper: bleeds to screen edges
  heroWrapper: {
    // Cancel the scroll view's horizontal padding so the bg bleeds edge-to-edge
    marginHorizontal: 0,
    overflow: 'hidden',
    paddingBottom: 32,
  },

  // White glass card over the deep-blue background
  heroCard: {
    marginHorizontal: 20,
    marginBottom: 0,
    padding: 24,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.90)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.80)',
    // Strong shadow anchors the card over the dark bg
    shadowColor: 'rgba(20,40,140,1)',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 40,
    elevation: 20,
    gap: 0,
  },

  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(30,30,60,0.20)',
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 20,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.8,
    color: '#4a4a6a',
  },

  headline: {
    fontSize: 36,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.8,
    lineHeight: 42,
    marginBottom: 16,
    color: '#0f0f1a',
  },

  heroBio: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
    color: '#4a4a6a',
    marginBottom: 0,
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
    backgroundColor: '#1a1a3a',
    shadowColor: 'rgba(20,20,40,1)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.20,
    shadowRadius: 12,
    elevation: 4,
  },
  btnPrimaryText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
  btnSecondary: {
    width: 46,
    height: 46,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(30,30,60,0.22)',
    backgroundColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Experience tiles
  tilesSection: {
    gap: 14,
    paddingHorizontal: 20,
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
    marginHorizontal: 20,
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
