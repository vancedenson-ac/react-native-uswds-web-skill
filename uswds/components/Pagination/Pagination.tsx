import React, { memo } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USAPaginationProps {
  /** Current page (1-based) */
  page: number;
  /** Total pages */
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Max visible page buttons (excluding prev/next) */
  maxVisible?: number;
  style?: ViewStyle;
}

function PageButton({
  label,
  onPress,
  disabled,
  active,
  theme,
}: {
  label: string | number;
  onPress: () => void;
  disabled?: boolean;
  active?: boolean;
  theme: import('../../theme/tokens').USWDSTheme;
}) {
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.95 });

  const bg = active ? theme.colors.primary : 'transparent';
  const color = active ? theme.colors.white : theme.colors.ink;
  const borderColor = active ? theme.colors.primary : theme.colors['base-light'];

  const content = (
    <Text style={[styles.pageText, { color, fontSize: theme.fontSizes.sm }]}>
      {label}
    </Text>
  );

  if (Platform.OS === 'web') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [
          styles.pageBtn,
          { backgroundColor: bg, borderColor, borderWidth: 1, borderRadius: theme.radius[1], paddingVertical: theme.units(0.5), paddingHorizontal: theme.units(1) },
          disabled && { opacity: 0.5 },
          pressed && !disabled && { opacity: 0.9 },
        ]}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[styles.pageBtn, { backgroundColor: bg, borderColor, borderWidth: 1, borderRadius: theme.radius[1], paddingVertical: theme.units(0.5), paddingHorizontal: theme.units(1) }, disabled && { opacity: 0.5 }]}
    >
      <Animated.View style={animatedStyle}>{content}</Animated.View>
    </Pressable>
  );
}

function USAPaginationInner({ page, totalPages, onPageChange, maxVisible = 5, style }: USAPaginationProps) {
  const theme = useUSWDSTheme();

  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  const start = Math.max(1, Math.min(page - Math.floor(maxVisible / 2), totalPages - maxVisible + 1));
  const end = Math.min(totalPages, start + maxVisible - 1);
  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <Animated.View entering={FadeIn.duration(180)} style={[styles.wrapper, style]}>
      <View style={[styles.row, { gap: theme.units(1) }]}>
        <PageButton
          label="Previous"
          onPress={() => onPageChange(page - 1)}
          disabled={prevDisabled}
          theme={theme}
        />
        {pages.map((p) => (
          <PageButton
            key={p}
            label={p}
            onPress={() => onPageChange(p)}
            active={p === page}
            theme={theme}
          />
        ))}
        <PageButton
          label="Next"
          onPress={() => onPageChange(page + 1)}
          disabled={nextDisabled}
          theme={theme}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  pageBtn: { minWidth: 36, alignItems: 'center', justifyContent: 'center' },
  pageText: { fontWeight: '600' },
});

export const USAPagination = memo(USAPaginationInner);
