import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';

export type ListStyle = 'default' | 'unordered' | 'ordered' | 'unstyled';

export interface USAListProps {
  items: (string | React.ReactNode)[];
  /** List style: bullets, numbers, or unstyled */
  listStyle?: ListStyle;
  /** Custom marker (e.g. "•" or "—") for unordered */
  marker?: string;
  style?: ViewStyle;
  itemStyle?: TextStyle;
}

function USAListInner({ items, listStyle = 'unordered', marker = '•', style, itemStyle }: USAListProps) {
  const theme = useUSWDSTheme();
  const isOrdered = listStyle === 'ordered';
  const isUnstyled = listStyle === 'unstyled';

  return (
    <View style={[styles.wrapper, style]}>
      {items.map((item, i) => (
        <Animated.View
          key={i}
          entering={FadeIn.delay(i * 30).duration(150)}
          style={[styles.row, { marginBottom: theme.units(1) }]}
        >
          {!isUnstyled ? (
            <Text style={[styles.marker, { color: theme.colors.base, marginRight: theme.units(1), fontSize: theme.fontSizes.body }, itemStyle]}>
              {isOrdered ? `${i + 1}.` : marker}
            </Text>
          ) : null}
          {typeof item === 'string' ? (
            <Text style={[styles.item, { color: theme.colors.ink, fontSize: theme.fontSizes.body, flex: 1 }, itemStyle]}>
              {item}
            </Text>
          ) : (
            <View style={{ flex: 1 }}>{item}</View>
          )}
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  marker: {},
  item: { lineHeight: 22 },
});

export const USAList = memo(USAListInner);
