import React, { memo } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useUSWDSTheme } from '../../theme';

/** Simple grid/container — USWDS-style max-width container with padding */
export interface USAGridProps {
  children: React.ReactNode;
  /** Max width (spacing key or px). Default desktop (1024) */
  maxWidth?: keyof typeof import('../../theme/tokens').spacing | number;
  /** Padding horizontal (spacing key or units multiple) */
  paddingX?: keyof typeof import('../../theme/tokens').spacing | number;
  /** Padding vertical */
  paddingY?: keyof typeof import('../../theme/tokens').spacing | number;
  style?: ViewStyle;
}

function USAGridInner({ children, maxWidth = 'desktop', paddingX = 2, paddingY, style }: USAGridProps) {
  const theme = useUSWDSTheme();
  const maxW = typeof maxWidth === 'number' ? theme.units(maxWidth as 1) : (theme.spacing[maxWidth as keyof typeof theme.spacing] ?? theme.spacing.desktop);
  const padX = typeof paddingX === 'number' ? theme.units(paddingX as 1) : (theme.spacing[paddingX as keyof typeof theme.spacing] ?? theme.spacing[2]);
  const padY = paddingY !== undefined
    ? (typeof paddingY === 'number' ? theme.units(paddingY as 1) : (theme.spacing[paddingY as keyof typeof theme.spacing] ?? theme.spacing[2]))
    : padX;

  return (
    <View style={[styles.outer, { maxWidth: maxW, paddingHorizontal: padX, paddingVertical: padY }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  outer: { width: '100%', alignSelf: 'center' },
});

export const USAGrid = memo(USAGridInner);
