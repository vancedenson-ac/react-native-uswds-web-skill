import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

export interface USAAlertProps {
  children: React.ReactNode;
  variant?: AlertVariant;
  /** Optional heading above body */
  heading?: string;
  /** Slim padding */
  slim?: boolean;
  /** No icon / no left border accent */
  noIcon?: boolean;
  style?: ViewStyle;
  headingStyle?: TextStyle;
}

function getAlertColors(theme: import('../../theme/tokens').USWDSTheme, variant: AlertVariant) {
  const c = theme.colors;
  switch (variant) {
    case 'success': return { bg: c['success-lighter'], border: c.success, text: c['success-dark'] };
    case 'warning': return { bg: c['warning-lighter'], border: c.warning, text: c['warning-dark'] };
    case 'error': return { bg: c['error-lighter'], border: c.error, text: c['error-dark'] };
    default: return { bg: c['info-lighter'], border: c.info, text: c['info-dark'] };
  }
}

function USAAlertInner({ children, variant = 'info', heading, slim = false, noIcon = false, style, headingStyle }: USAAlertProps) {
  const theme = useUSWDSTheme();
  const { bg, border, text } = getAlertColors(theme, variant);
  const padding = slim ? theme.units(1.5) : theme.units(2);

  return (
    <Animated.View
      entering={FadeInDown.duration(220).springify()}
      style={[
        styles.outer,
        {
          backgroundColor: bg,
          borderLeftWidth: noIcon ? 0 : 4,
          borderLeftColor: border,
          padding,
        },
        style,
      ]}
    >
      {heading ? (
        <Text style={[styles.heading, { color: text, fontSize: theme.fontSizes.lg }, headingStyle]}>{heading}</Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text style={[styles.body, { color: text, fontSize: theme.fontSizes.body }]}>{children}</Text>
      ) : (
        children
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: 4,
  },
  heading: {
    fontWeight: '700',
    marginBottom: 4,
  },
  body: {
    lineHeight: 22,
  },
});

export const USAAlert = memo(USAAlertInner);
