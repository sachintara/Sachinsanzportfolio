import React from 'react';
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { projects, type Project } from '@/data/projects';

// -------------------------------------------------------------------
// Extracted component so useAnimatedStyle is NOT called inside a map
// -------------------------------------------------------------------
function ProjectCard({ project, index, onPress }: {
  project: Project;
  index: number;
  onPress: () => void;
}) {
  const colors = useColors();

  return (
    <TouchableOpacity
      testID={`project-card-${project.slug}`}
      activeOpacity={0.88}
      onPress={onPress}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      {/* Thumbnail */}
      <View style={[styles.thumbnail, { backgroundColor: project.gradient }]}>
        {/* Decorative grid overlay */}
        <View style={styles.gridOverlay} />

        {/* Glow orb */}
        <View
          style={[
            styles.glowOrb,
            { backgroundColor: project.accent + '33' },
          ]}
        />

        {/* Index */}
        <Text style={styles.indexText}>0{index + 1}</Text>

        {/* Category pill */}
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{project.category.toUpperCase()}</Text>
        </View>

        {/* Year */}
        <Text style={styles.yearText}>{project.year}</Text>

        {/* Arrow */}
        <View style={styles.arrowBtn}>
          <Feather name="arrow-right" size={13} color="#fff" />
        </View>
      </View>

      {/* Card body */}
      <View style={styles.cardBody}>
        <Text style={[styles.cardTitle, { color: colors.foreground }]}>
          {project.title}
        </Text>
        <Text style={[styles.cardDesc, { color: colors.mutedForeground }]} numberOfLines={2}>
          {project.description}
        </Text>
        <Text style={[styles.cardImpact, { color: colors.primary }]}>
          {project.impact}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// -------------------------------------------------------------------
// Main screen
// -------------------------------------------------------------------
export default function WorkScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: topPad + 16, paddingBottom: bottomPad + 100 },
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.headerLabel, { color: colors.mutedForeground }]}>
              SELECTED WORK
            </Text>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>
              Work.
            </Text>
            <Text style={[styles.headerMeta, { color: colors.mutedForeground }]}>
              2022 — 2024
            </Text>
          </View>
        }
        renderItem={({ item, index }) => (
          <ProjectCard
            project={item}
            index={index}
            onPress={() => router.push(`/project/${item.slug}`)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    gap: 0,
  },
  header: {
    marginBottom: 24,
  },
  headerLabel: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 2.5,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 56,
    fontFamily: 'Inter_700Bold',
    letterSpacing: -2,
    lineHeight: 60,
    marginBottom: 4,
  },
  headerMeta: {
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
  },
  thumbnail: {
    height: 200,
    position: 'relative',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.07,
    backgroundColor: 'transparent',
    borderWidth: 0,
    // Simulated grid via nested dividers isn't possible cleanly in RN,
    // but the dark gradient + orb glow gives enough texture.
  },
  glowOrb: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 9999,
    top: '10%',
    left: '30%',
    filter: Platform.OS === 'web' ? ('blur(40px)' as any) : undefined,
  },
  indexText: {
    position: 'absolute',
    top: 18,
    left: 20,
    color: 'rgba(255,255,255,0.3)',
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    letterSpacing: 2,
  },
  categoryPill: {
    position: 'absolute',
    bottom: 18,
    left: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    borderRadius: 100,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  categoryText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 9,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.5,
  },
  yearText: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    color: 'rgba(255,255,255,0.35)',
    fontSize: 11,
    fontFamily: 'Inter_400Regular',
  },
  arrowBtn: {
    position: 'absolute',
    top: 16,
    right: 18,
    width: 30,
    height: 30,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: 22,
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  cardDesc: {
    fontSize: 13,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  cardImpact: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    marginTop: 2,
  },
  separator: {
    height: 16,
  },
});
