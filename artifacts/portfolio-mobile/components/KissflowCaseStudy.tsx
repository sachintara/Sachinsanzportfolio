/**
 * KissflowCaseStudy — rich mobile case study sections for kissflow-app-builder.
 *
 * Exports four named section components that drop into ProjectDetailScreen
 * in place of the generic insight, principle, impact, and learnings sections:
 *
 *   KissflowInsights     — 5 problem-insight cards
 *   KissflowDecisions    — 3 design-decision cards with before/after strips
 *   KissflowOutcomes     — 6 outcome metric tiles (2-col grid)
 *   KissflowLearnings    — 4 numbered learning rows
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';

// ─── Static before/after annotations per design decision ─────────────────────

const DECISION_ANNOTATIONS: Array<{ before: string; after: string }> = [
  {
    before:
      'Linear navigation — every module switch destroyed canvas state. Up to 11 context breaks per 2-hour session, each costing ~30 s of re-orientation.',
    after:
      'Persistent tabs preserve scroll position, selection, and in-progress work. Navigation failure rate: ~60% → under 10%.',
  },
  {
    before:
      'Navigation organised around system architecture, not user intent. Users opened support tickets for features that already existed.',
    after:
      'Intent-based IA: five modules in the natural build sequence (Data → Pages → Workflows → Preview → Deploy). Features findable without support.',
  },
  {
    before:
      'Flat UI that served neither expert nor novice — no progressive depth, no way to start simple and access power when ready.',
    after:
      'Three-tier component architecture with design tokens. Change primary colour once — it propagates everywhere across the app.',
  },
];

// ─── Shared primitives ───────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  const colors = useColors();
  return (
    <Text style={[s.sectionLabel, { color: colors.mutedForeground }]}>
      {text.toUpperCase()}
    </Text>
  );
}

function IntroParagraph({ children }: { children: string }) {
  const colors = useColors();
  return <Text style={[s.introParagraph, { color: colors.mutedForeground }]}>{children}</Text>;
}

// ─── Section A: 5 problem insight cards ──────────────────────────────────────

function InsightCard({ index, text }: { index: number; text: string }) {
  const colors = useColors();
  return (
    <View style={[s.insightCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[s.badge, { backgroundColor: colors.primary + '18' }]}>
        <Text style={[s.badgeText, { color: colors.primary }]}>
          {String(index + 1).padStart(2, '0')}
        </Text>
      </View>
      <Text style={[s.insightText, { color: colors.foreground }]}>{text}</Text>
    </View>
  );
}

export function KissflowInsights({ insights }: { insights: string[] }) {
  return (
    <View style={s.section}>
      <SectionLabel text="Key Insights — 5 Patterns" />
      <IntroParagraph>
        Six weeks of discovery — interviews, shadow sessions, 320 tagged observations in Dovetail
        — surfaced five structural patterns behind the 95% abandonment rate.
      </IntroParagraph>
      {insights.map((text, i) => (
        <InsightCard key={i} index={i} text={text} />
      ))}
    </View>
  );
}

// ─── Section B: 3 design-decision cards with before/after ────────────────────

function DecisionCard({
  title,
  desc,
  before,
  after,
}: {
  title: string;
  desc: string;
  before: string;
  after: string;
}) {
  const colors = useColors();
  return (
    <View style={[s.decisionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Header */}
      <View style={s.decisionHeader}>
        <View style={[s.decisionDot, { backgroundColor: colors.primary }]} />
        <Text style={[s.decisionTitle, { color: colors.foreground }]}>{title}</Text>
      </View>
      <Text style={[s.decisionDesc, { color: colors.mutedForeground }]}>{desc}</Text>

      {/* Before */}
      <View style={[s.beforeAfterBox, s.beforeBox]}>
        <Text style={s.beforeAfterLabel}>BEFORE</Text>
        <Text style={s.beforeText}>{before}</Text>
      </View>

      {/* After */}
      <View style={[s.beforeAfterBox, s.afterBox]}>
        <Text style={s.beforeAfterLabel}>AFTER</Text>
        <Text style={s.afterText}>{after}</Text>
      </View>
    </View>
  );
}

export function KissflowDecisions({
  principles,
}: {
  principles: Array<{ title: string; desc: string }>;
}) {
  return (
    <View style={s.section}>
      <SectionLabel text="Design Decisions" />
      <IntroParagraph>
        Three structural decisions — not cosmetic ones — rebuilt the product from the ground up.
        Each targets a root cause, not a symptom.
      </IntroParagraph>
      {principles.map((p, i) => (
        <DecisionCard
          key={i}
          title={p.title}
          desc={p.desc}
          before={DECISION_ANNOTATIONS[i]?.before ?? ''}
          after={DECISION_ANNOTATIONS[i]?.after ?? ''}
        />
      ))}
    </View>
  );
}

// ─── Section C: 6 outcome metric tiles ───────────────────────────────────────

function MetricTile({ metric, label }: { metric: string; label: string }) {
  const colors = useColors();
  return (
    <View style={[s.metricTile, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[s.metricValue, { color: colors.primary }]}>{metric}</Text>
      <Text style={[s.metricLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

export function KissflowOutcomes({
  businessImpact,
}: {
  businessImpact: Array<{ metric: string; label: string }>;
}) {
  return (
    <View style={s.section}>
      <SectionLabel text="Business Impact" />
      <View style={s.metricsGrid}>
        {businessImpact.map((item, i) => (
          <MetricTile key={i} metric={item.metric} label={item.label} />
        ))}
      </View>
    </View>
  );
}

// ─── Section D: 4 numbered learnings ─────────────────────────────────────────

function LearningRow({ index, text }: { index: number; text: string }) {
  const colors = useColors();
  return (
    <View style={[s.learningRow, { borderBottomColor: colors.border }]}>
      <Text style={[s.learningNum, { color: colors.primary }]}>
        {String(index + 1).padStart(2, '0')}
      </Text>
      <Text style={[s.learningText, { color: colors.foreground }]}>{text}</Text>
    </View>
  );
}

export function KissflowLearnings({ learnings }: { learnings: string[] }) {
  return (
    <View style={s.section}>
      <SectionLabel text="Learnings" />
      {learnings.map((text, i) => (
        <LearningRow key={i} index={i} text={text} />
      ))}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  section: {
    paddingVertical: 24,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2,
    marginBottom: 10,
  },
  introParagraph: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    marginBottom: 16,
  },

  // Insight cards
  insightCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  badge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
  },
  insightText: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
    flex: 1,
  },

  // Decision cards
  decisionCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginBottom: 12,
    gap: 10,
  },
  decisionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  decisionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
    flexShrink: 0,
  },
  decisionTitle: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    flex: 1,
  },
  decisionDesc: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  beforeAfterBox: {
    borderRadius: 10,
    padding: 12,
    gap: 4,
  },
  beforeBox: {
    backgroundColor: '#fef2f2',
  },
  afterBox: {
    backgroundColor: '#f0fdf4',
  },
  beforeAfterLabel: {
    fontSize: 9,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  beforeText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
    color: '#991b1b',
  },
  afterText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
    color: '#15803d',
  },

  // Metrics grid — 2 columns
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metricTile: {
    width: '47%',
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 6,
  },
  metricValue: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -0.5,
  },
  metricLabel: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
  },

  // Learnings
  learningRow: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  learningNum: {
    fontSize: 13,
    fontFamily: 'Inter_700Bold',
    letterSpacing: 0.5,
    flexShrink: 0,
    width: 28,
  },
  learningText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    flex: 1,
  },
});
