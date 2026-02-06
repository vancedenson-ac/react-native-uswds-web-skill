import React, { memo } from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

const springConfig = { damping: 15, stiffness: 400 };

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'base' | 'outline' | 'outline-inverse' | 'ghost' | 'danger';
export type ButtonSize = 'big' | 'medium' | 'small';

export interface USAButtonProps {
  children: string | React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
  /** Unstyled: no background/border, for custom styling */
  unstyled?: boolean;
  /** Full width */
  fullWidth?: boolean;
  /** accessibility */
  accessibilityLabel?: string;
}

function USAButtonInner({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  onPress,
  style,
  textStyle,
  unstyled = false,
  fullWidth = false,
  accessibilityLabel,
}: USAButtonProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.98 });

  const backgroundColor = unstyled ? 'transparent' : getBgColor(theme.colors, variant, disabled);
  const textColor = getTextColor(theme.colors, variant, disabled);
  const borderColor = getBorderColor(theme.colors, variant, disabled);
  const paddingVertical = size === 'big' ? 12 : size === 'small' ? 6 : 8;
  const paddingHorizontal = size === 'big' ? 24 : size === 'small' ? 12 : 16;
  const fontSize = size === 'big' ? theme.fontSizes.lg : size === 'small' ? theme.fontSizes.sm : theme.fontSizes.md;

  const containerStyle: ViewStyle = {
    backgroundColor,
    borderWidth: variant === 'outline' || variant === 'outline-inverse' || variant === 'ghost' ? 2 : 0,
    borderColor,
    borderRadius: theme.radius[2],
    paddingVertical: theme.units(paddingVertical as 1),
    paddingHorizontal: theme.units(paddingHorizontal as 2),
    minHeight: size === 'big' ? 48 : size === 'small' ? 32 : 40,
    alignSelf: fullWidth ? 'stretch' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
  };

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={({ pressed }) => [
          containerStyle,
          fullWidth && { width: '100%' },
          pressed && !disabled && { opacity: 0.92 },
          style,
        ]}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
      >
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : typeof children === 'string' ? (
          <Text style={[styles.text, { color: textColor, fontSize }, textStyle]}>{children}</Text>
        ) : (
          children
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled || loading}
      style={[containerStyle, fullWidth && { width: '100%' }, style]}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
    >
      <Animated.View style={[styles.inner, animatedStyle]}>
        {loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : typeof children === 'string' ? (
          <Text style={[styles.text, { color: textColor, fontSize }, textStyle]}>{children}</Text>
        ) : (
          children
        )}
      </Animated.View>
    </Pressable>
  );
}

function getBgColor(colors: typeof import('../../theme/tokens').colors, v: ButtonVariant, disabled: boolean): string {
  if (disabled) return colors.disabled;
  switch (v) {
    case 'primary': return colors.primary;
    case 'secondary': return colors.secondary;
    case 'accent': return colors['accent-cool'];
    case 'base': return colors.base;
    case 'outline':
    case 'ghost': return 'transparent';
    case 'outline-inverse': return 'transparent';
    case 'danger': return colors.error;
    default: return colors.primary;
  }
}

function getTextColor(colors: typeof import('../../theme/tokens').colors, v: ButtonVariant, disabled: boolean): string {
  if (disabled) return colors['base-darkest'];
  switch (v) {
    case 'primary':
    case 'secondary':
    case 'accent':
    case 'base':
    case 'danger': return colors.white;
    case 'outline':
    case 'ghost': return colors.primary;
    case 'outline-inverse': return colors.white;
    default: return colors.white;
  }
}

function getBorderColor(colors: typeof import('../../theme/tokens').colors, v: ButtonVariant, disabled: boolean): string {
  if (disabled) return colors.disabled;
  switch (v) {
    case 'outline': return colors.primary;
    case 'outline-inverse': return colors.white;
    case 'ghost': return 'transparent';
    default: return 'transparent';
  }
}

const styles = StyleSheet.create({
  inner: { alignItems: 'center', justifyContent: 'center' },
  text: { fontWeight: '700' },
});

export const USAButton = memo(USAButtonInner);
