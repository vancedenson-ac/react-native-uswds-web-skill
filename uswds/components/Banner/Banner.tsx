import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';

/** USWDS-style government style site banner (official .gov notice) */
export interface USABannerProps {
  /** Short label, e.g. "Official website of ....." */
  label?: string;
  /** Optional longer description */
  description?: string;
  /** Compact (single line) */
  compact?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

function USABannerInner({ label = 'Official website of an Advanced react-native-USWDS', description, compact = false, style, textStyle }: USABannerProps) {
  const theme = useUSWDSTheme();

  return (
    <Animated.View
      entering={FadeInDown.duration(220).springify()}
      style={[
        styles.outer,
        {
          backgroundColor: theme.colors['base-lightest'],
          borderBottomWidth: 1,
          borderBottomColor: theme.colors['base-lighter'],
          paddingVertical: compact ? theme.units(1) : theme.units(1.5),
          paddingHorizontal: theme.units(2),
        },
        style,
      ]}
    >
      <View style={styles.row}>
        <Text style={[styles.label, { color: theme.colors.ink, fontSize: theme.fontSizes.sm, fontWeight: '700' }, textStyle]}>
          {label}
        </Text>
        {description && !compact ? (
          <Text style={[styles.desc, { color: theme.colors.base, fontSize: theme.fontSizes.xs, marginTop: theme.units(0.5) }, textStyle]}>
            {description}
          </Text>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: {},
  row: {},
  label: {},
  desc: {},
});

export const USABanner = memo(USABannerInner);
