import React, { memo } from 'react';
import { Pressable, Text, StyleSheet, TextStyle, ViewStyle, Platform } from 'react-native';
import Animated from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USALinkProps {
  children: string | React.ReactNode;
  onPress?: () => void;
  /** Visual style: default (blue underline), muted, or nav */
  variant?: 'default' | 'muted' | 'nav';
  /** Show visited state (different color) */
  visited?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  accessibilityLabel?: string;
}

function USALinkInner({
  children,
  onPress,
  variant = 'default',
  visited = false,
  style,
  textStyle,
  accessibilityLabel,
}: USALinkProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ opacityActive: 0.8 });

  const color =
    variant === 'muted'
      ? theme.colors['base-dark']
      : visited
        ? theme.colors['primary-darker']
        : theme.colors['primary-vivid'];

  const baseTextStyle: TextStyle = {
    color,
    fontSize: theme.fontSizes.body,
    textDecorationLine: variant === 'default' ? 'underline' : 'none',
    fontWeight: '400',
  };

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [pressed && { opacity: 0.8 }, style]}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="link"
      >
        {typeof children === 'string' ? (
          <Text style={[baseTextStyle, textStyle]}>{children}</Text>
        ) : (
          children
        )}
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut} style={style} accessibilityLabel={accessibilityLabel} accessibilityRole="link">
      <Animated.View style={animatedStyle}>
        {typeof children === 'string' ? (
          <Text style={[baseTextStyle, textStyle]}>{children}</Text>
        ) : (
          children
        )}
      </Animated.View>
    </Pressable>
  );
}

export const USALink = memo(USALinkInner);
