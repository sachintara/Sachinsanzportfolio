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
import { GlassCard } from '@/components/GlassCard';
import { AnimatedOrb } from '@/components/AnimatedOrb';
import {
  SACHIN_DRIBBBLE,
  SACHIN_DRIBBBLE_PUBLIC,
  SACHIN_EMAIL,
  SACHIN_LINKEDIN,
  SACHIN_TWITTER,
} from '@workspace/content';

const socialLinks = [
  {
    id: 'linkedin',
    icon: 'logo-linkedin' as const,
    label: 'LinkedIn',
    url: SACHIN_LINKEDIN,
  },
  {
    id: 'twitter',
    icon: 'logo-twitter' as const,
    label: 'Twitter',
    url: SACHIN_TWITTER,
  },
  // Dribbble is only shown once the designer account is approved and public.
  // Flip SACHIN_DRIBBBLE_PUBLIC to true in lib/content/src/contact.ts to re-enable.
  ...(SACHIN_DRIBBBLE_PUBLIC
    ? [{ id: 'dribbble', icon: 'logo-dribbble' as const, label: 'Dribbble', url: SACHIN_DRIBBBLE }]
    : []),
];

export default function ConnectScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  // Header now handles the top safe area; only add a small content gap.
  const topPad = 0;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const handleEmail = () => {
    const subject = encodeURIComponent("Let's work together");
    Linking.openURL(`mailto:${SACHIN_EMAIL}?subject=${subject}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated gradient orbs */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <AnimatedOrb
          color="rgba(107,107,219,0.22)"
          size={380}
          top={-80}
          right={-60}
          duration={42000}
          range={28}
        />
        <AnimatedOrb
          color="rgba(212,160,192,0.16)"
          size={300}
          top={200}
          left={-80}
          duration={58000}
          range={22}
        />
        <AnimatedOrb
          color="rgba(160,196,184,0.13)"
          size={340}
          bottom={80}
          right={20}
          duration={72000}
          range={18}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 24, paddingBottom: bottomPad + 100 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View
            style={[styles.badge, { borderColor: colors.border }]}
          >
            <Text style={[styles.badgeText, { color: '#3a3a6a' }]}>
              GET IN TOUCH
            </Text>
          </View>

          <Text style={[styles.headline, { color: colors.foreground }]}>
            Let's build something{' '}
            <Text style={{ color: '#6b6bdb' }}>intentional.</Text>
          </Text>

          <Text style={[styles.subtext, { color: '#4a4a6a' }]}>
            I'm currently open to select advisory roles and freelance projects.
            If you have a gnarly product problem, I'd love to hear about it.
          </Text>
        </View>

        {/* Availability indicator */}
        <View style={[styles.availabilityRow, { backgroundColor: 'rgba(74,222,128,0.08)', borderColor: 'rgba(74,222,128,0.3)' }]}>
          <View style={styles.availabilityDot} />
          <Text style={[styles.availabilityText, { color: '#3a6a4a' }]}>
            Available for new projects · Usually responds within 24 hours
          </Text>
        </View>

        {/* Email CTA card */}
        <GlassCard style={styles.emailCard} intensity={80}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(107,107,219,0.12)' }]}>
            <Feather name="mail" size={24} color="#6b6bdb" />
          </View>

          <View style={styles.emailContent}>
            <Text style={[styles.emailLabel, { color: colors.mutedForeground }]}>
              EMAIL
            </Text>
            <Text style={[styles.emailAddress, { color: colors.foreground }]}>
              {SACHIN_EMAIL}
            </Text>
          </View>

          <TouchableOpacity
            testID="btn-send-message"
            activeOpacity={0.8}
            style={[styles.sendBtn, { backgroundColor: colors.foreground }]}
            onPress={handleEmail}
          >
            <Text style={styles.sendBtnText}>Send a message</Text>
            <Feather name="arrow-right" size={15} color="#fff" />
          </TouchableOpacity>
        </GlassCard>

        {/* LinkedIn card */}
        <TouchableOpacity
          testID="btn-linkedin-connect"
          activeOpacity={0.85}
          onPress={() => Linking.openURL(SACHIN_LINKEDIN)}
        >
          <GlassCard style={styles.linkedinCard} intensity={70}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(10,102,194,0.12)' }]}>
              <Ionicons name="logo-linkedin" size={24} color="#0a66c2" />
            </View>
            <View style={styles.emailContent}>
              <Text style={[styles.emailLabel, { color: colors.mutedForeground }]}>
                LINKEDIN
              </Text>
              <Text style={[styles.emailAddress, { color: colors.foreground }]}>
                Sachin — Product Designer
              </Text>
            </View>
            <Feather name="external-link" size={18} color={colors.mutedForeground} />
          </GlassCard>
        </TouchableOpacity>

        {/* Social links section */}
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
            FIND ME ON
          </Text>
          <View style={styles.socialRow}>
            {socialLinks.map((link) => (
              <TouchableOpacity
                key={link.id}
                testID={`btn-${link.id}-connect`}
                activeOpacity={0.7}
                style={[
                  styles.socialBtn,
                  { backgroundColor: colors.secondary, borderColor: colors.border },
                ]}
                onPress={() => Linking.openURL(link.url)}
              >
                <Ionicons name={link.icon} size={22} color={colors.mutedForeground} />
                <Text style={[styles.socialLabel, { color: colors.mutedForeground }]}>
                  {link.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Closing note */}
        <View
          style={[
            styles.noteCard,
            {
              borderLeftColor: 'rgba(107,107,219,0.4)',
              backgroundColor: 'rgba(107,107,219,0.04)',
            },
          ]}
        >
          <Text style={[styles.noteText, { color: '#5a5a80' }]}>
            "Great design isn't about making things look good. It's about making things work for the people who use them."
          </Text>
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
  header: {
    gap: 14,
    marginBottom: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  headline: {
    fontSize: 38,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -1,
    lineHeight: 44,
  },
  subtext: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 100,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4ade80',
    shadowColor: '#4ade80',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  availabilityText: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
    flex: 1,
  },
  emailCard: {
    padding: 24,
    gap: 16,
  },
  linkedinCard: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailContent: {
    flex: 1,
    gap: 3,
  },
  emailLabel: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  emailAddress: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: -0.2,
  },
  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 100,
  },
  sendBtnText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
  section: {
    gap: 12,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 6,
  },
  socialLabel: {
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
  },
  noteCard: {
    borderLeftWidth: 3,
    borderRadius: 8,
    paddingLeft: 16,
    paddingVertical: 14,
    paddingRight: 16,
  },
  noteText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
