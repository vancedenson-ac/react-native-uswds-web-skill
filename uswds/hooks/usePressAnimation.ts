import { useCallback } from 'react';
import { useSharedValue, withSpring, withTiming, useAnimatedStyle } from 'react-native-reanimated';

const defaultSpring = { damping: 15, stiffness: 400 };

export function usePressAnimation(options?: {
  scaleActive?: number;
  opacityActive?: number;
}) {
  const scaleActive = options?.scaleActive ?? 0.97;
  const opacityActive = options?.opacityActive ?? 0.92;
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const onPressIn = useCallback(() => {
    scale.set(withSpring(scaleActive, defaultSpring));
    opacity.set(withTiming(opacityActive, { duration: 80 }));
  }, [scaleActive, opacityActive]);

  const onPressOut = useCallback(() => {
    scale.set(withSpring(1, defaultSpring));
    opacity.set(withTiming(1, { duration: 120 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return { animatedStyle, onPressIn, onPressOut };
}
