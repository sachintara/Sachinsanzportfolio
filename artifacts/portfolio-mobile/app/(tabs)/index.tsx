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
import { GlassCard } from '@/components/GlassCard';
import { AnimatedOrb } from '@/components/AnimatedOrb';

const stats = [
  { value: '8+', label: 'Years' },
  { value: '20+', label: 'Products' },
  { value: '2', label: 'Companies' },
];

const skills = [
  'Product Design',
  'UX Research',
  'Design Systems',
  'Prototyping',
  'No-code Dev',
  'User Testing',
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated gradient orbs */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <AnimatedOrb
          color="rgba(107,107,219,0.22)"
          size={360}
          top={-60}
          left={-40}
          duration={40000}
          range={30}
        />
        <AnimatedOrb
          color="rgba(212,160,192,0.15)"
          size={280}
          top={80}
          right={-80}
          duration={55000}
          range={24}
        />
        <AnimatedOrb
          color="rgba(160,196,184,0.12)"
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
        {/* Hero card */}
        <GlassCard style={styles.heroCard} intensity={70}>
          {/* Badge */}
          <View
            style={[
              styles.badge,
              { borderColor: colors.border },
            ]}
          >
            <Text style={[styles.badgeText, { color: '#3a3a6a' }]}>
              PRODUCT DESIGNER · 8 YEARS
            </Text>
          </View>

          <Text style={[styles.heroName, { color: colors.foreground }]}>
            Hi, I'm Sachin.
          </Text>

          <Text style={[styles.heroTagline, { color: '#4040a0' }]}>
            "I design products that see the world through users' eyes."
          </Text>

          <Text style={[styles.heroBio, { color: '#4a4a6a' }]}>
            Designer with 8 years of experience building intuitive integrations,
            communities, and mobile apps. No-code/low-code development for
            user-centric solutions.
          </Text>

          {/* CTA buttons */}
          <View style={styles.ctaRow}>
            <TouchableOpacity
              testID="btn-view-work"
              activeOpacity={0.8}
              style={[styles.btnPrimary, { backgroundColor: colors.foreground }]}
              onPress={() => router.push('/(tabs)/work')}
            >
              <Text style={[styles.btnPrimaryText, { color: '#fff' }]}>
                View My Work
              </Text>
              <Feather name="arrow-right" size={15} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              testID="btn-connect"
              activeOpacity={0.8}
              style={[styles.btnSecondary, { borderColor: 'rgba(20,20,40,0.2)' }]}
              onPress={() => Linking.openURL('mailto:sachin@example.com')}
            >
              <Feather name="mail" size={15} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Stats strip */}
        <View style={[styles.statsCard, { backgroundColor: 'rgba(255,255,255,0.7)', borderColor: colors.border }]}>
          {stats.map((s, i) => (
            <React.Fragment key={s.value}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.foreground }]}>
                  {s.value}
                </Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
                  {s.label}
                </Text>
              </View>
              {i < stats.length - 1 && (
                <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* Skills */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            EXPERTISE
          </Text>
          <View style={styles.skillsWrap}>
            {skills.map((skill) => (
              <View
                key={skill}
                style={[styles.skillPill, { backgroundColor: colors.secondary, borderColor: colors.border }]}
              >
                <Text style={[styles.skillText, { color: colors.primary }]}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quote */}
        <View style={[styles.quoteCard, { borderLeftColor: 'rgba(107,107,219,0.4)', backgroundColor: 'rgba(107,107,219,0.04)' }]}>
          <Text style={[styles.quoteText, { color: '#5a5a80' }]}>
            "Great design isn't about making things look good. It's about making things work for the people who use them."
          </Text>
        </View>

        {/* Social links */}
        <View style={styles.socialRow}>
          <TouchableOpacity
            testID="btn-linkedin"
            activeOpacity={0.6}
            style={[styles.socialBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={() => Linking.openURL('https://linkedin.com')}
          >
            <Ionicons name="logo-linkedin" size={20} color={colors.mutedForeground} />
          </TouchableOpacity>
          <TouchableOpacity
            testID="btn-dribbble"
            activeOpacity={0.6}
            style={[styles.socialBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={() => Linking.openURL('https://dribbble.com')}
          >
            <Ionicons name="logo-dribbble" size={20} color={colors.mutedForeground} />
          </TouchableOpacity>
          <TouchableOpacity
            testID="btn-twitter"
            activeOpacity={0.6}
            style={[styles.socialBtn, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={() => Linking.openURL('https://twitter.com')}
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
    gap: 16,
  },
  heroCard: {
    padding: 28,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 20,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  heroName: {
    fontSize: 42,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1,
    lineHeight: 48,
    marginBottom: 12,
  },
  heroTagline: {
    fontSize: 17,
    fontFamily: 'Inter_400Regular',
    fontStyle: 'italic',
    lineHeight: 26,
    marginBottom: 14,
  },
  heroBio: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    marginBottom: 24,
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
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
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: 36,
    opacity: 0.5,
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillPill: {
    borderRadius: 100,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  skillText: {
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  quoteCard: {
    borderLeftWidth: 3,
    borderRadius: 8,
    paddingLeft: 16,
    paddingVertical: 14,
    paddingRight: 16,
  },
  quoteText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
    fontStyle: 'italic',
  },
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
