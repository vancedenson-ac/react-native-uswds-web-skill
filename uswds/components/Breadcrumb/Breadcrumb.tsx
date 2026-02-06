import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Pressable, Platform } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USABreadcrumbItem {
  label: string;
  href?: string;
  onPress?: () => void;
}

export interface USABreadcrumbProps {
  items: USABreadcrumbItem[];
  style?: ViewStyle;
  itemStyle?: TextStyle;
}

function BreadcrumbLink({
  item,
  isLast,
  theme,
  itemStyle,
}: {
  item: USABreadcrumbItem;
  isLast: boolean;
  theme: import('../../theme/tokens').USWDSTheme;
  itemStyle?: TextStyle;
}) {
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ opacityActive: 0.8 });

  const color = isLast ? theme.colors.ink : theme.colors['primary-vivid'];
  const fontWeight = isLast ? '700' : '400';

  const text = (
    <Text style={[styles.link, { color, fontSize: theme.fontSizes.sm, fontWeight }, itemStyle]}>
      {item.label}
    </Text>
  );

  if (isLast || (!item.onPress && !item.href)) {
    return <View style={styles.linkWrap}>{text}</View>;
  }

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={item.onPress}
        style={({ pressed }) => [styles.linkWrap, pressed && { opacity: 0.8 }]}
      >
        {text}
      </Pressable>
    );
  }

  return (
    <Pressable onPress={item.onPress} onPressIn={onPressIn} onPressOut={onPressOut} style={styles.linkWrap}>
      <Animated.View style={animatedStyle}>{text}</Animated.View>
    </Pressable>
  );
}

function USABreadcrumbInner({ items, style, itemStyle }: USABreadcrumbProps) {
  const theme = useUSWDSTheme();

  return (
    <Animated.View entering={FadeIn.duration(180)} style={[styles.wrapper, style]} accessibilityLabel="Breadcrumb">
      {items.map((item, i) => (
        <View key={i} style={[styles.row, { marginRight: i < items.length - 1 ? theme.units(1) : 0 }]}>
          <BreadcrumbLink item={item} isLast={i === items.length - 1} theme={theme} itemStyle={itemStyle} />
          {i < items.length - 1 ? (
            <Text style={[styles.sep, { color: theme.colors.base, fontSize: theme.fontSizes.sm, marginLeft: theme.units(0.5) }]}>
              /
            </Text>
          ) : null}
        </View>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  linkWrap: {},
  link: {},
  sep: {},
});

export const USABreadcrumb = memo(USABreadcrumbInner);
