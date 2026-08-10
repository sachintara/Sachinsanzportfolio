import React from 'react';
import { useWindowDimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedReaction,
  withTiming,
  withDelay,
  Easing,
  SharedValue,
} from 'react-native-reanimated';

// Duration / easing shared across all scroll-reveal animations in the app
export const SCROLL_REVEAL_CFG = {
  duration: 320,
  easing: Easing.out(Easing.cubic),
};

export const REVEAL_TRANSLATE_Y = 12; // px — small distance keeps GPU cost low on Android

/**
 * ScrollRevealView
 *
 * Fades + slides up when the view enters the viewport.
 *
 * Key behaviour:
 *  - The reaction observes BOTH scrollY AND layoutY together, so if a section
 *    is already visible when its layout measurement arrives (common for above-
 *    the-fold content), the animation fires immediately without waiting for the
 *    next scroll event.
 *  - `layout.y` from `onLayout` is the view's Y offset inside the scroll
 *    content container — i.e. the same coordinate space as scrollY. This works
 *    correctly when ScrollRevealView is a direct child of the scroll container
 *    (or a View that is). Avoid nesting ScrollRevealView inside another
 *    ScrollRevealView's animated wrapper, as inner onLayout values would be
 *    relative to the inner Animated.View rather than the scroll container.
 *
 * Props:
 *  - scrollY   SharedValue<number> — from useScrollViewOffset()
 *  - delay     optional ms delay before the animation starts (useful for stagger)
 *  - threshold optional px from the bottom of the screen before triggering (default 60)
 *  - style     optional extra ViewStyle
 */
export function ScrollRevealView({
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

  // Observe both scroll offset AND layout position together.
  // This ensures the check runs when layoutY is first set (fixing the case
  // where content is already in view on mount) as well as on every subsequent
  // scroll update.
  useAnimatedReaction(
    () => ({ scroll: scrollY.value, layout: layoutY.value }),
    ({ scroll, layout }) => {
      'worklet';
      if (!triggered.value && layout >= 0) {
        const visibleBottom = scroll + screenHeight - threshold;
        if (layout < visibleBottom) {
          triggered.value = true;
          opacity.value = withDelay(delay, withTiming(1, SCROLL_REVEAL_CFG));
          translateY.value = withDelay(delay, withTiming(0, SCROLL_REVEAL_CFG));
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
      // preventing per-frame CPU rasterisation on lower-end devices.
      renderToHardwareTextureAndroid
      onLayout={(e) => {
        // layout.y is relative to the scroll content container — exactly what
        // we need. Setting this triggers the animated reaction above.
        layoutY.value = e.nativeEvent.layout.y;
      }}
    >
      {children}
    </Animated.View>
  );
}
