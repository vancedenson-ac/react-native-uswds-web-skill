import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Pressable, Platform } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USACardProps {
  children: React.ReactNode;
  /** Optional title (header) */
  title?: string;
  /** Optional footer (e.g. button) */
  footer?: React.ReactNode;
  onPress?: () => void;
  /** Elevated shadow */
  elevated?: boolean;
  /** Compact padding */
  compact?: boolean;
  style?: ViewStyle;
  titleStyle?: TextStyle;
}

function USACardInner({ children, title, footer, onPress, elevated = false, compact = false, style, titleStyle }: USACardProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.995 });
  const padding = compact ? theme.units(1.5) : theme.units(2);
  const shadow = elevated ? theme.shadow['2'] : theme.shadow.none;

  const content = (
    <>
      {title ? (
        <Text style={[styles.title, { fontSize: theme.fontSizes.xl, color: theme.colors.ink, marginBottom: theme.units(1) }, titleStyle]}>
          {title}
        </Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text style={[styles.body, { fontSize: theme.fontSizes.body, color: theme.colors.base }]}>{children}</Text>
      ) : (
        children
      )}
      {footer ? <View style={[styles.footer, { marginTop: theme.units(1.5) }]}>{footer}</View> : null}
    </>
  );

  const containerStyle: ViewStyle = {
    backgroundColor: theme.colors.white,
    borderRadius: theme.radius[2],
    padding,
    borderWidth: 1,
    borderColor: theme.colors['base-lighter'],
    ...shadow,
  };

  if (onPress) {
    if (Platform.OS === 'web') {
      return (
        <Pressable
          onPress={onPress}
          style={({ pressed }) => [containerStyle, pressed && { opacity: 0.98 }, style]}
        >
          {content}
        </Pressable>
      );
    }
    return (
      <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut} style={[containerStyle, style]}>
        <Animated.View style={animatedStyle}>{content}</Animated.View>
      </Pressable>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(200)} style={[containerStyle, style]}>
      {content}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  body: { lineHeight: 22 },
  footer: {},
});

export const USACard = memo(USACardInner);
