import React, { memo } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useUSWDSTheme } from '../../theme';

export interface USAButtonGroupProps {
  children: React.ReactNode;
  /** Horizontal gap between buttons (spacing key or units multiple) */
  gap?: keyof typeof import('../../theme/tokens').spacing | number;
  /** Wrap to next line on narrow screens */
  wrap?: boolean;
  style?: ViewStyle;
}

function USAButtonGroupInner({ children, gap = 2, wrap = true, style }: USAButtonGroupProps) {
  const theme = useUSWDSTheme();
  const gapPx = typeof gap === 'number' ? theme.units(gap as 1) : (theme.spacing[gap as keyof typeof theme.spacing] ?? theme.spacing[2]);
  const arr = React.Children.toArray(children);

  return (
    <View style={[styles.row, { flexWrap: wrap ? 'wrap' : 'nowrap' }, style]}>
      {arr.map((child, i) => (
        <View key={i} style={i < arr.length - 1 ? { marginRight: gapPx } : undefined}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export const USAButtonGroup = memo(USAButtonGroupInner);
