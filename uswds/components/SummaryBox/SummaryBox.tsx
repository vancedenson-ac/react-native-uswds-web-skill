import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';

export interface USASummaryBoxProps {
  children: React.ReactNode;
  /** Optional heading (e.g. "Key information") */
  heading?: string;
  /** Optional list of key points (rendered as list) */
  list?: string[];
  style?: ViewStyle;
  headingStyle?: TextStyle;
}

function USASummaryBoxInner({ children, heading, list, style, headingStyle }: USASummaryBoxProps) {
  const theme = useUSWDSTheme();

  return (
    <Animated.View
      entering={FadeIn.duration(220)}
      style={[
        styles.outer,
        {
          backgroundColor: theme.colors['primary-lighter'],
          borderLeftWidth: 4,
          borderLeftColor: theme.colors.primary,
          padding: theme.units(2),
          borderRadius: theme.radius[2],
        },
        style,
      ]}
    >
      {heading ? (
        <Text
          style={[
            styles.heading,
            { color: theme.colors.ink, fontSize: theme.fontSizes.xl, marginBottom: theme.units(1) },
            headingStyle,
          ]}
        >
          {heading}
        </Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text style={[styles.body, { color: theme.colors.ink, fontSize: theme.fontSizes.body }]}>{children}</Text>
      ) : (
        children
      )}
      {list && list.length > 0 ? (
        <View style={{ marginTop: theme.units(1) }}>
          {list.map((item, i) => (
            <View key={i} style={[styles.listRow, { marginBottom: theme.units(0.5) }]}>
              <Text style={[styles.bullet, { color: theme.colors.primary }]}>•</Text>
              <Text style={[styles.listItem, { color: theme.colors.ink, fontSize: theme.fontSizes.body }]}>{item}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  outer: {},
  heading: { fontWeight: '700' },
  body: { lineHeight: 22 },
  listRow: { flexDirection: 'row', alignItems: 'flex-start' },
  bullet: { marginRight: 6 },
  listItem: { flex: 1 },
});

export const USASummaryBox = memo(USASummaryBoxInner);
