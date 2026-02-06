import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USACheckboxProps {
  label: string;
  checked?: boolean;
  indeterminate?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

function USACheckboxInner({
  label,
  checked = false,
  indeterminate = false,
  disabled = false,
  onChange,
  style,
  textStyle,
}: USACheckboxProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.97 });
  const scale = useSharedValue(1);

  const boxStyle: ViewStyle = {
    width: 20,
    height: 20,
    borderRadius: theme.radius[1],
    borderWidth: 2,
    borderColor: disabled ? theme.colors.disabled : theme.colors['base-dark'],
    backgroundColor: checked || indeterminate ? (disabled ? theme.colors.disabled : theme.colors.primary) : 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const labelColor = disabled ? theme.colors.disabled : theme.colors.ink;

  const content = (
    <>
      <View style={boxStyle}>
        {checked && !indeterminate ? (
          <Text style={[styles.check, { color: theme.colors.white, fontSize: 12 }]}>✓</Text>
        ) : indeterminate ? (
          <View style={[styles.indicator, { backgroundColor: theme.colors.white }]} />
        ) : null}
      </View>
      <Text style={[styles.label, { color: labelColor, fontSize: theme.fontSizes.body, marginLeft: theme.units(1) }, textStyle]}>
        {label}
      </Text>
    </>
  );

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={() => !disabled && onChange?.(!checked)}
        disabled={disabled}
        style={({ pressed }) => [styles.row, pressed && !disabled && { opacity: 0.9 }, style]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
        accessibilityLabel={label}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={() => !disabled && onChange?.(!checked)}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled}
      style={[styles.row, style]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
      accessibilityLabel={label}
    >
      <Animated.View style={[styles.row, animatedStyle]}>{content}</Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  check: { fontWeight: '700' },
  indicator: { width: 10, height: 2, borderRadius: 1 },
  label: {},
});

export const USACheckbox = memo(USACheckboxInner);
