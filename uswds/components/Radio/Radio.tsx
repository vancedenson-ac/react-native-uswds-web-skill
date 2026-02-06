import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USARadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface USARadioProps {
  name: string;
  options: USARadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  style?: ViewStyle;
  optionStyle?: ViewStyle;
  textStyle?: TextStyle;
}

function RadioOption({
  name,
  option,
  selected,
  onChange,
  optionStyle,
  textStyle,
}: {
  name: string;
  option: USARadioOption;
  selected: boolean;
  onChange?: (value: string) => void;
  optionStyle?: ViewStyle;
  textStyle?: TextStyle;
}) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.97 });

  const outerStyle: ViewStyle = {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: option.disabled ? theme.colors.disabled : theme.colors['base-dark'],
    alignItems: 'center',
    justifyContent: 'center',
  };

  const innerStyle: ViewStyle = selected && !option.disabled
    ? {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: theme.colors.primary,
      }
    : {};

  const labelColor = option.disabled ? theme.colors.disabled : theme.colors.ink;

  const content = (
    <>
      <View style={outerStyle}>
        <View style={innerStyle} />
      </View>
      <Text style={[styles.label, { color: labelColor, fontSize: theme.fontSizes.body, marginLeft: theme.units(1) }, textStyle]}>
        {option.label}
      </Text>
    </>
  );

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={() => !option.disabled && onChange?.(option.value)}
        disabled={option.disabled}
        style={({ pressed }) => [styles.row, pressed && !option.disabled && { opacity: 0.9 }, optionStyle]}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected, disabled: option.disabled }}
        accessibilityLabel={option.label}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={() => !option.disabled && onChange?.(option.value)}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={option.disabled}
      style={[styles.row, optionStyle]}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled: option.disabled }}
      accessibilityLabel={option.label}
    >
      <Animated.View style={[styles.row, animatedStyle]}>{content}</Animated.View>
    </Pressable>
  );
}

function USARadioInner({ name, options, value, onChange, style, optionStyle, textStyle }: USARadioProps) {
  const theme = useUSWDSTheme();

  return (
    <View style={[styles.group, style]} accessibilityRole="radiogroup" accessibilityLabel={name}>
      {options.map((opt) => (
        <View key={opt.value} style={{ marginBottom: theme.units(1) }}>
          <RadioOption
            name={name}
            option={opt}
            selected={value === opt.value}
            onChange={onChange}
            optionStyle={optionStyle}
            textStyle={textStyle}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {},
  row: { flexDirection: 'row', alignItems: 'center' },
  label: {},
});

export const USARadio = memo(USARadioInner);
