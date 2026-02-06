import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export type SiteAlertVariant = 'info' | 'success' | 'warning' | 'error' | 'emergency';

/** USWDS Site Alert — urgent sitewide message (e.g. emergency, maintenance) */
export interface USASiteAlertProps {
  variant?: SiteAlertVariant;
  heading?: string;
  children: React.ReactNode;
  /** Dismissible (show close) */
  onDismiss?: () => void;
  style?: ViewStyle;
  headingStyle?: TextStyle;
}

function getSiteAlertColors(theme: import('../../theme/tokens').USWDSTheme, variant: SiteAlertVariant) {
  const c = theme.colors;
  switch (variant) {
    case 'success': return { bg: c['success-lighter'], text: c['success-dark'], border: c.success };
    case 'warning': return { bg: c['warning-lighter'], text: c['warning-dark'], border: c.warning };
    case 'error':
    case 'emergency': return { bg: c['error-lighter'], text: c['error-dark'], border: c.error };
    default: return { bg: c['info-lighter'], text: c['info-dark'], border: c.info };
  }
}

function USASiteAlertInner({ variant = 'info', heading, children, onDismiss, style, headingStyle }: USASiteAlertProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.98 });
  const { bg, text, border } = getSiteAlertColors(theme, variant);

  const content = (
    <>
      {heading ? (
        <Text style={[styles.heading, { color: text, fontSize: theme.fontSizes.lg, marginBottom: theme.units(0.5) }, headingStyle]}>
          {heading}
        </Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text style={[styles.body, { color: text, fontSize: theme.fontSizes.body }]}>{children}</Text>
      ) : (
        children
      )}
      {onDismiss ? (
        Platform.OS === 'web' ? (
          <Pressable onPress={onDismiss} style={({ pressed }) => [styles.close, pressed && { opacity: 0.8 }]}>
            <Text style={[styles.closeText, { color: text }]}>×</Text>
          </Pressable>
        ) : (
          <Pressable onPress={onDismiss} onPressIn={onPressIn} onPressOut={onPressOut} style={styles.close}>
            <Animated.View style={animatedStyle}>
              <Text style={[styles.closeText, { color: text }]}>×</Text>
            </Animated.View>
          </Pressable>
        )
      ) : null}
    </>
  );

  return (
    <Animated.View
      entering={FadeInDown.duration(220).springify()}
      style={[
        styles.outer,
        {
          backgroundColor: bg,
          borderLeftWidth: 4,
          borderLeftColor: border,
          padding: theme.units(2),
          borderRadius: theme.radius[1],
        },
        style,
      ]}
    >
      {content}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: { position: 'relative' },
  heading: { fontWeight: '700' },
  body: { lineHeight: 22 },
  close: { position: 'absolute', top: 8, right: 8, padding: 4 },
  closeText: { fontSize: 20, fontWeight: '700' },
});

export const USASiteAlert = memo(USASiteAlertInner);
