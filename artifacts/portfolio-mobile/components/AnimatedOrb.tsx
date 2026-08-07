import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface AnimatedOrbProps {
  color: string;
  size: number;
  top?: number | string;
  bottom?: number | string;
  left?: number | string;
  right?: number | string;
  duration: number;
  range: number;
}

export function AnimatedOrb({
  color,
  size,
  top,
  bottom,
  left,
  right,
  duration,
  range,
}: AnimatedOrbProps) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);

  useEffect(() => {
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
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value }, { translateY: ty.value }],
  }));

  return (
    <Animated.View
      style={[
        styles.orb,
        animStyle,
        {
          width: size,
          height: size,
          backgroundColor: color,
          top: top as any,
          bottom: bottom as any,
          left: left as any,
          right: right as any,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    borderRadius: 9999,
  },
});
