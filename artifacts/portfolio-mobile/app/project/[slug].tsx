import React, { useEffect } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedRef,
  useScrollViewOffset,
  useAnimatedReaction,
  withTiming,
  withDelay,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { projects } from '@/data/projects';
import { getProjectImage } from '@/utils/projectImages';
import {
  KissflowInsights,
  KissflowDecisions,
  KissflowOutcomes,
  KissflowLearnings,
} from '@/components/KissflowCaseStudy';

// ------------------------------------------------------------------
// Animation constants
// ------------------------------------------------------------------
// Duration kept at 320ms — feels deliberate without being slow.
// translateY is 12px (down from 18) to reduce per-frame GPU pixel movement,
// which benefits lower-end Android devices.
const ANIM_CFG = { duration: 320, easing: Easing.out(Easing.cubic) };
const HERO_DURATION = 320;
const TITLE_DELAY = HERO_DURATION + 50; // staggered just after hero completes
const REVEAL_TRANSLATE_Y = 12; // px — smaller distance → less GPU work on low-end Android

// ------------------------------------------------------------------
// ScrollRevealView — fades + slides up when it enters the viewport
// ------------------------------------------------------------------
function ScrollRevealView({
  children,
  scrollY,
  delay = 0,
  threshold = 60,
  style,
}: {
  children: React.ReactNode;
  scrollY: SharedValue<number>;
  delay?: number;
  threshold?: number;
  style?: object;
}) {
  const { height: screenHeight } = useWindowDimensions();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(REVEAL_TRANSLATE_Y);
  const triggered = useSharedValue(false);
  const layoutY = useSharedValue(-1);

  useAnimatedReaction(
    () => scrollY.value,
    (currentScroll) => {
      'worklet';
      if (!triggered.value && layoutY.value >= 0) {
        const visibleBottom = currentScroll + screenHeight - threshold;
        if (layoutY.value < visibleBottom) {
          triggered.value = true;
          opacity.value = withDelay(delay, withTiming(1, ANIM_CFG));
          translateY.value = withDelay(delay, withTiming(0, ANIM_CFG));
        }
      }
    },
  );

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[animStyle, style]}
      // Promotes this layer to a GPU texture during the animation on Android,
      // preventing per-frame CPU rasterization on lower-end devices.
      renderToHardwareTextureAndroid
      onLayout={(e) => {
        // layout.y is relative to the scroll content container — exactly what we need
        layoutY.value = e.nativeEvent.layout.y;
      }}
    >
      {children}
    </Animated.View>
  );
}

// ------------------------------------------------------------------
// Section components
// ------------------------------------------------------------------
function SectionLabel({ text }: { text: string }) {
  const colors = useColors();
  return (
    <Text style={[sectionStyles.label, { color: colors.mutedForeground }]}>
      {text.toUpperCase()}
    </Text>
  );
}

function BodyText({ text }: { text: string }) {
  const colors = useColors();
  return (
    <Text style={[sectionStyles.body, { color: colors.foreground }]}>
      {text}
    </Text>
  );
}

function InsightItem({ text }: { text: string }) {
  const colors = useColors();
  return (
    <View style={sectionStyles.insightRow}>
      <View style={[sectionStyles.dot, { backgroundColor: colors.primary }]} />
      <Text style={[sectionStyles.insightText, { color: colors.foreground }]}>
        {text}
      </Text>
    </View>
  );
}

function PrincipleCard({ title, desc }: { title: string; desc: string }) {
  const colors = useColors();
  return (
    <View
      style={[
        sectionStyles.principleCard,
        { backgroundColor: colors.secondary, borderColor: colors.border },
      ]}
    >
      <Text style={[sectionStyles.principleTitle, { color: colors.primary }]}>
        {title}
      </Text>
      <Text style={[sectionStyles.principleDesc, { color: colors.mutedForeground }]}>
        {desc}
      </Text>
    </View>
  );
}

function ImpactStat({ metric, label }: { metric: string; label: string }) {
  const colors = useColors();
  return (
    <View style={[sectionStyles.impactCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[sectionStyles.impactMetric, { color: colors.primary }]}>
        {metric}
      </Text>
      <Text style={[sectionStyles.impactLabel, { color: colors.mutedForeground }]}>
        {label}
      </Text>
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  label: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
    marginBottom: 10,
  },
  body: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
  },
  insightRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    flexShrink: 0,
  },
  insightText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    flex: 1,
  },
  principleCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
    gap: 6,
  },
  principleTitle: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  principleDesc: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  impactCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    gap: 6,
    minWidth: 90,
  },
  impactMetric: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  impactLabel: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
    textAlign: 'center',
  },
});

// ------------------------------------------------------------------
// Main screen
// ------------------------------------------------------------------
export default function ProjectDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const project = projects.find((p) => p.slug === slug);

  // Scroll tracking for reveal animations
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useScrollViewOffset(scrollRef);

  // Hero entrance animation — scale + fade on mount
  const heroOpacity = useSharedValue(0);
  const heroScale = useSharedValue(0.96);

  // Title block — fades + slides up shortly after hero completes
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(REVEAL_TRANSLATE_Y);

  useEffect(() => {
    // Hero
    heroOpacity.value = withTiming(1, ANIM_CFG);
    heroScale.value = withTiming(1, ANIM_CFG);
    // Title block — staggered 50ms after hero
    titleOpacity.value = withDelay(TITLE_DELAY, withTiming(1, ANIM_CFG));
    titleTranslateY.value = withDelay(TITLE_DELAY, withTiming(0, ANIM_CFG));
  }, []);

  const heroAnimStyle = useAnimatedStyle(() => ({
    opacity: heroOpacity.value,
    transform: [{ scale: heroScale.value }],
  }));

  const titleAnimStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const isKissflow = project?.slug === 'kissflow-app-builder';

  if (!project) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Feather name="alert-circle" size={32} color={colors.mutedForeground} />
        <Text style={[styles.notFoundText, { color: colors.mutedForeground }]}>
          Project not found
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Floating header */}
      <View
        style={[
          styles.header,
          {
            top: topPad,
            borderColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          testID="btn-back"
          onPress={() => router.back()}
          activeOpacity={0.7}
          style={[styles.backBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Feather name="arrow-left" size={18} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]} numberOfLines={1}>
          {project.title.split('—')[0].trim()}
        </Text>
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topPad + 72, paddingBottom: bottomPad + 40 },
        ]}
        scrollEventThrottle={32}
      >
        {/* Hero thumbnail — animates in on mount */}
        <Animated.View style={[styles.heroThumb, { backgroundColor: project.gradient }, heroAnimStyle]}>
          {/* Hero image — shown when available */}
          {getProjectImage(project.heroImage) ? (
            <Image
              source={getProjectImage(project.heroImage)}
              style={styles.heroImage}
              contentFit="cover"
              transition={300}
            />
          ) : (
            /* Gradient-only fallback glow */
            <View
              style={[styles.heroGlow, { backgroundColor: project.accent + '40' }]}
            />
          )}

          {/* Scrim keeps text legible over the image */}
          <View style={styles.heroScrim} />

          <View style={styles.heroMeta}>
            <View style={styles.metaChip}>
              <Text style={styles.metaChipText}>{project.category.toUpperCase()}</Text>
            </View>
            <Text style={styles.heroYear}>{project.year}</Text>
          </View>
          <View style={styles.heroInfo}>
            <Text style={styles.heroImpact}>{project.impact}</Text>
          </View>
        </Animated.View>

        {/* Title & meta — staggered entrance after hero */}
        <Animated.View style={[styles.titleBlock, titleAnimStyle]}>
          <Text style={[styles.projectTitle, { color: colors.foreground }]}>
            {project.title}
          </Text>
          <Text style={[styles.projectDesc, { color: colors.mutedForeground }]}>
            {project.description}
          </Text>

          {/* Meta row */}
          <View style={[styles.metaRow, { borderTopColor: colors.border, borderBottomColor: colors.border }]}>
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>ROLE</Text>
              <Text style={[styles.metaValue, { color: colors.foreground }]}>{project.role}</Text>
            </View>
            <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>TIMELINE</Text>
              <Text style={[styles.metaValue, { color: colors.foreground }]}>{project.timeline}</Text>
            </View>
            <View style={[styles.metaDivider, { backgroundColor: colors.border }]} />
            <View style={styles.metaItem}>
              <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>TEAM</Text>
              <Text style={[styles.metaValue, { color: colors.foreground }]} numberOfLines={1}>
                {project.teamSize}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Background */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.section}>
            <SectionLabel text="Background" />
            <BodyText text={project.narrative.background} />
          </View>
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Problem */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.section}>
            <SectionLabel text="The Problem" />
            <BodyText text={project.narrative.problem} />
          </View>
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Research */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.section}>
            <SectionLabel text="Research" />
            <BodyText text={project.narrative.research} />
          </View>
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Key Insights */}
        <ScrollRevealView scrollY={scrollY}>
          {isKissflow ? (
            <KissflowInsights insights={project.narrative.insights} />
          ) : (
            <View style={styles.section}>
              <SectionLabel text="Key Insights" />
              {project.narrative.insights.map((insight, i) => (
                <InsightItem key={i} text={insight} />
              ))}
            </View>
          )}
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Design Principles */}
        <ScrollRevealView scrollY={scrollY}>
          {isKissflow ? (
            <KissflowDecisions principles={project.narrative.principles} />
          ) : (
            <View style={styles.section}>
              <SectionLabel text="Design Principles" />
              {project.narrative.principles.map((p, i) => (
                <PrincipleCard key={i} title={p.title} desc={p.desc} />
              ))}
            </View>
          )}
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Iterations */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.section}>
            <SectionLabel text="Iterations" />
            <BodyText text={project.narrative.iterations} />
          </View>
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Tradeoffs */}
        <ScrollRevealView scrollY={scrollY}>
          <View style={styles.section}>
            <SectionLabel text="Tradeoffs" />
            <BodyText text={project.narrative.tradeoffs} />
          </View>
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Business Impact */}
        <ScrollRevealView scrollY={scrollY}>
          {isKissflow ? (
            <KissflowOutcomes businessImpact={project.narrative.businessImpact} />
          ) : (
            <View style={styles.section}>
              <SectionLabel text="Business Impact" />
              <View style={styles.impactRow}>
                {project.narrative.businessImpact.map((impact, i) => (
                  <ImpactStat key={i} metric={impact.metric} label={impact.label} />
                ))}
              </View>
            </View>
          )}
        </ScrollRevealView>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Learnings */}
        <ScrollRevealView scrollY={scrollY}>
          {isKissflow ? (
            <KissflowLearnings learnings={project.narrative.learnings} />
          ) : (
            <View style={styles.section}>
              <SectionLabel text="Learnings" />
              {project.narrative.learnings.map((l, i) => (
                <InsightItem key={i} text={l} />
              ))}
            </View>
          )}
        </ScrollRevealView>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  notFoundText: {
    fontSize: 15,
    fontFamily: 'Inter_400Regular',
  },
  header: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    zIndex: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 100,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  headerTitle: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    gap: 0,
  },
  heroThumb: {
    height: 220,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 24,
    justifyContent: 'space-between',
    padding: 20,
  },
  heroImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  heroGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 9999,
    top: '0%',
    left: '30%',
  },
  heroMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  metaChip: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  metaChipText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  heroYear: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  heroInfo: {
    gap: 4,
  },
  heroImpact: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
  },
  titleBlock: {
    marginBottom: 32,
    gap: 10,
  },
  projectTitle: {
    fontSize: 26,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  projectDesc: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 14,
    marginTop: 8,
  },
  metaItem: {
    flex: 1,
    gap: 3,
  },
  metaLabel: {
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  metaValue: {
    fontSize: 12,
    fontFamily: 'Inter_500Medium',
  },
  metaDivider: {
    width: 1,
    marginHorizontal: 12,
    opacity: 0.5,
  },
  section: {
    paddingVertical: 24,
  },
  divider: {
    height: 1,
    opacity: 0.5,
  },
  impactRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
});
