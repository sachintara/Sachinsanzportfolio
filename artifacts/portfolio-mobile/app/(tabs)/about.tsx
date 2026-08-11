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
import { Feather, Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useTheme } from '@/contexts/ThemeContext';
import { GlassCard } from '@/components/GlassCard';
import { AnimatedOrb } from '@/components/AnimatedOrb';
import {
  SACHIN_LINKEDIN,
  SACHIN_TWITTER,
  disciplines,
  experienceTiles,
  principles,
  experience,
  ABOUT_BIO_1,
  ABOUT_BIO_2,
} from '@workspace/content';

export default function AboutScreen() {
  const colors = useColors();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();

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
        {/* ── Header ── */}
        <View style={styles.section}>
          {/* Badge */}
          <View style={[styles.badge, { borderColor: colors.border }]}>
            <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
              ABOUT
            </Text>
          </View>

          <Text style={[styles.heroName, { color: colors.foreground }]}>
            Designer who sees{'\n'}
            <Text style={{ color: colors.primary }}>through users' eyes.</Text>
          </Text>

          <Text style={[styles.heroBio, { color: colors.mutedForeground }]}>
            {ABOUT_BIO_1}
          </Text>
          <Text style={[styles.heroBio, { color: colors.mutedForeground, marginTop: 10 }]}>
            {ABOUT_BIO_2}
          </Text>
        </View>

        {/* ── Disciplines ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            DISCIPLINES
          </Text>
          <View style={styles.pillsWrap}>
            {disciplines.map((d) => (
              <GlassCard key={d} style={styles.pill} intensity={50}>
                <Text style={[styles.pillText, { color: colors.primary }]}>
                  {d}
                </Text>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* ── What I Bring ── */}
        <View style={styles.section}>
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
                    backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.65)',
                    borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(200,200,230,0.6)',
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
                  <Feather
                    name={tile.icon as React.ComponentProps<typeof Feather>['name']}
                    size={18}
                    color={colors.primary}
                  />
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

        {/* ── Operating Principles ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            OPERATING PRINCIPLES
          </Text>
          <View style={styles.cardStack}>
            {principles.map((p, i) => (
              <GlassCard key={i} style={styles.principleCard} intensity={60}>
                <Text style={[styles.principleTitle, { color: colors.foreground }]}>
                  {p.title}
                </Text>
                <Text style={[styles.principleDesc, { color: colors.mutedForeground }]}>
                  {p.desc}
                </Text>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* ── Experience ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            EXPERIENCE
          </Text>
          <View style={styles.cardStack}>
            {experience.map((job, i) => (
              <GlassCard key={i} style={styles.expCard} intensity={60}>
                <View style={styles.expHeader}>
                  <Text style={[styles.expCompany, { color: colors.foreground }]}>
                    {job.company}
                  </Text>
                  <Text style={[styles.expYear, { color: colors.mutedForeground }]}>
                    {job.year}
                  </Text>
                </View>
                <Text style={[styles.expRole, { color: colors.primary }]}>
                  {job.role}
                </Text>
                <Text style={[styles.expDesc, { color: colors.mutedForeground }]}>
                  {job.desc}
                </Text>
              </GlassCard>
            ))}
          </View>
        </View>

        {/* ── Social links ── */}
        <View style={styles.socialRow}>
          <TouchableOpacity
            testID="btn-linkedin"
            activeOpacity={0.6}
            style={[
              styles.socialBtn,
              { backgroundColor: colors.secondary, borderColor: colors.border },
            ]}
            onPress={() => Linking.openURL(SACHIN_LINKEDIN)}
          >
            <Ionicons name="logo-linkedin" size={20} color={colors.mutedForeground} />
          </TouchableOpacity>
          <TouchableOpacity
            testID="btn-twitter"
            activeOpacity={0.6}
            style={[
              styles.socialBtn,
              { backgroundColor: colors.secondary, borderColor: colors.border },
            ]}
            onPress={() => Linking.openURL(SACHIN_TWITTER)}
          >
            <Ionicons name="logo-twitter" size={20} color={colors.mutedForeground} />
          </TouchableOpacity>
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
    gap: 32,
  },

  // Header
  section: {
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

  // Disciplines
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
    marginBottom: 14,
  },
  pillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  pillText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },

  // What I Bring tiles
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

  // Shared card stack
  cardStack: {
    gap: 12,
  },

  // Principles
  principleCard: {
    padding: 24,
    gap: 10,
  },
  principleTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 22,
  },
  principleDesc: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
  },

  // Experience
  expCard: {
    padding: 24,
    gap: 6,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 2,
  },
  expCompany: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    flex: 1,
  },
  expYear: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 0.2,
  },
  expRole: {
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 6,
  },
  expDesc: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },

  // Social
  socialRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    paddingTop: 8,
  },
  socialBtn: {
    width: 48,
    height: 48,
    borderRadius: 100,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
