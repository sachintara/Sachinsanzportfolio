import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface BlobProps {
  color: string;
  size: number;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  duration: number;
  range: number;
  phaseOffset?: number;
}

function AnimatedBlob({
  color,
  size,
  top,
  bottom,
  left,
  right,
  duration,
  range,
  phaseOffset = 0,
}: BlobProps) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);

  useEffect(() => {
    // Stagger start so blobs don't move in sync
    const timer = setTimeout(() => {
      tx.value = withRepeat(
        withSequence(
          withTiming(range, {
            duration: duration * 0.5,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(-range, {
            duration: duration * 0.5,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      );
      ty.value = withRepeat(
        withSequence(
          withTiming(-range * 0.7, {
            duration: duration * 0.55,
            easing: Easing.inOut(Easing.sin),
          }),
          withTiming(range * 0.7, {
            duration: duration * 0.45,
            easing: Easing.inOut(Easing.sin),
          }),
        ),
        -1,
        true,
      );
    }, phaseOffset);
    return () => clearTimeout(timer);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.blob,
        animStyle,
        {
          width: size,
          height: size,
          backgroundColor: color,
          top,
          bottom,
          left,
          right,
        },
      ]}
    />
  );
}

/**
 * Deep-blue/indigo animated hero background.
 * Matches the PremiumHeroBg on the web portfolio home screen:
 * a base indigo gradient + drifting blurred blobs.
 * Position this as absoluteFill behind the hero content.
 */
export function DeepBlueHeroBg() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Base gradient */}
      <LinearGradient
        colors={['#2230a8', '#2d3dba', '#3848cc', '#1d2898']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Drifting blobs — approximates the CSS radial-gradient blobs with blur */}
      <AnimatedBlob
        color="rgba(126,169,255,0.55)"
        size={300}
        top={-80}
        left={-60}
        duration={22000}
        range={28}
        phaseOffset={0}
      />
      <AnimatedBlob
        color="rgba(77,124,240,0.50)"
        size={260}
        top={-40}
        right={-70}
        duration={26000}
        range={22}
        phaseOffset={3000}
      />
      <AnimatedBlob
        color="rgba(158,194,255,0.42)"
        size={320}
        bottom={-80}
        left={20}
        duration={30000}
        range={18}
        phaseOffset={6000}
      />
      <AnimatedBlob
        color="rgba(106,99,232,0.48)"
        size={220}
        bottom={-60}
        right={-20}
        duration={28000}
        range={20}
        phaseOffset={9000}
      />

      {/* Subtle top-edge darkening so status bar stays readable */}
      <LinearGradient
        colors={['rgba(20,30,100,0.22)', 'transparent']}
        style={[StyleSheet.absoluteFill, { bottom: undefined, height: 120 }]}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    borderRadius: 9999,
  },
});
