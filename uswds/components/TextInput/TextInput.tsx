import React, { memo, forwardRef } from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  StyleSheet,
  ViewStyle,
  TextInputProps as RNTextInputProps,
  Platform,
} from 'react-native';
import { useUSWDSTheme } from '../../theme';

export interface USATextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  hint?: string;
  error?: string;
  /** Input container style */
  style?: ViewStyle;
  /** Size: default (40px height), small */
  size?: 'default' | 'small';
  /** Success state (green border) */
  success?: boolean;
  /** Disabled */
  disabled?: boolean;
}

function USATextInputInner(
  { label, hint, error, style, size = 'default', success, disabled, ...props }: USATextInputProps,
  ref: React.Ref<RNTextInput>
) {
  const theme = useUSWDSTheme();
  const focused = useSharedValue(0);

  const borderColor = error
    ? theme.colors.error
    : success
      ? theme.colors.success
      : theme.colors['base-light'];
  const height = size === 'small' ? 32 : 40;
  const paddingH = theme.units(2);
  const paddingV = size === 'small' ? theme.units(0.5) : theme.units(1);

  const containerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor,
    borderRadius: theme.radius[1],
    backgroundColor: disabled ? theme.colors['base-lightest'] : theme.colors.white,
    minHeight: height,
    paddingHorizontal: paddingH,
    paddingVertical: paddingV,
    justifyContent: 'center',
  };

  return (
    <View style={[styles.wrapper, style]}>
      {label ? (
        <Text style={[styles.label, { color: theme.colors.ink, fontSize: theme.fontSizes.sm, marginBottom: theme.units(0.5) }]}>
          {label}
        </Text>
      ) : null}
      <View style={containerStyle}>
        <RNTextInput
          ref={ref}
          editable={!disabled}
          placeholderTextColor={theme.colors.base}
          style={[
            styles.input,
            {
              color: theme.colors.ink,
              fontSize: theme.fontSizes.body,
              padding: 0,
              minHeight: size === 'small' ? 20 : 24,
            },
          ]}
          {...props}
        />
      </View>
      {hint && !error ? (
        <Text style={[styles.hint, { color: theme.colors.base, fontSize: theme.fontSizes.xs, marginTop: theme.units(0.5) }]}>
          {hint}
        </Text>
      ) : null}
      {error ? (
        <Text style={[styles.error, { color: theme.colors.error, fontSize: theme.fontSizes.sm, marginTop: theme.units(0.5) }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  label: { fontWeight: '600' },
  input: {},
  hint: {},
  error: { fontWeight: '500' },
});

export const USATextInput = memo(forwardRef<RNTextInput, USATextInputProps>(USATextInputInner));
