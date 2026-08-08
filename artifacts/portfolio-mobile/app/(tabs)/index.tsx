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
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useTheme } from '@/contexts/ThemeContext';
import { GlassCard } from '@/components/GlassCard';
import { AnimatedOrb } from '@/components/AnimatedOrb';
import {
  SACHIN_EMAIL,
  SACHIN_LINKEDIN,
  SACHIN_DRIBBBLE,
  SACHIN_TWITTER,
} from '@workspace/content';

const disciplines = [
  'User Research',
  'Cross-functional Collaboration',
  'Human-centered Design',
  'Interaction Design',
  'Responsive Design',
  'Design Systems',
  'Prototyping',
  'No-code / Low-code',
  'Mobile App Design',
  'Enterprise UX',
];

const principles = [
  {
    title: 'Human-centered above all',
    desc: 'Every decision starts with the user. Not the stakeholder, not the metric — the person trying to get something done.',
  },
  {
    title: 'Reduce cognitive load',
    desc: "Every element on screen demands a fraction of the user's attention. Make sure it's earning its place.",
  },
  {
    title: 'Intuition is earned, not assumed',
    desc: "Something only feels obvious after you've done the research. Intuitive design is the result of understanding, not guessing.",
  },
];

const experience = [
  {
    role: 'Product Designer',
    company: 'AI Banking (Aya Project)',
    year: '2024',
    desc: 'Designed an AI companion experience for Islamic banking in the UAE — from brief to working prototype, with Sharia-compliance woven into every interaction.',
  },
  {
    role: 'Product Designer',
    company: 'Kissflow',
    year: '2022 — 2024',
    desc: 'Led product design across the App Builder revamp and HRM suite. Shipped to 10,000+ enterprise users across 500+ organizations globally.',
  },
  {
    role: 'Product Designer',
    company: 'Integrations & Communities',
    year: '2019 — 2022',
    desc: 'Designed intuitive integration flows and community-facing products, focused on reducing friction for non-technical users.',
  },
  {
    role: 'UX Designer',
    company: 'Mobile & No-Code Products',
    year: '2016 — 2019',
    desc: 'Built early career experience on mobile-first, no-code/low-code platforms — developing a deep appreciation for user-centric constraint.',
  },
];

export default function HomeScreen() {
  const colors = useColors();
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Header now handles the top safe area; only add a small content gap.
  const topPad = 0;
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
          { paddingTop: topPad + 24, paddingBottom: bottomPad + 100 },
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
            I'm Sachin — a Product Designer with 8 years of experience building
            digital products that feel right to the people who use them. I've
            worked across integrations, communities, mobile apps, enterprise
            platforms, and AI products.
          </Text>
          <Text style={[styles.heroBio, { color: colors.mutedForeground, marginTop: 10 }]}>
            My approach is rooted in human-centered design — understanding
            context deeply before touching a single pixel. I believe intuitive
            design is earned through research, not assumed through aesthetics.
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
            testID="btn-dribbble"
            activeOpacity={0.6}
            style={[
              styles.socialBtn,
              { backgroundColor: colors.secondary, borderColor: colors.border },
            ]}
            onPress={() => Linking.openURL(SACHIN_DRIBBBLE)}
          >
            <Ionicons name="logo-dribbble" size={20} color={colors.mutedForeground} />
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
