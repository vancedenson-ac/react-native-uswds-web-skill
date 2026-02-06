import React, { memo } from 'react';
import { Text, StyleSheet, TextStyle, TextProps } from 'react-native';
import { useUSWDSTheme } from '../../theme';

export type USAHeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type USABodySize = 'body' | 'lead' | 'small';

export interface USATypographyProps extends TextProps {
  /** Heading level or body/lead/small */
  variant?: USAHeadingLevel | USABodySize;
  /** Override color (theme key or hex) */
  color?: keyof typeof import('../../theme/tokens').colors | string;
  /** Center text */
  center?: boolean;
  /** Max lines (ellipsize) */
  numberOfLines?: number;
  children: React.ReactNode;
  style?: TextStyle;
}

const headingSizes: Record<USAHeadingLevel, number> = {
  h1: 40,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 17,
  h6: 15,
};

function USATypographyInner({
  variant = 'body',
  color,
  center = false,
  numberOfLines,
  children,
  style,
  ...props
}: USATypographyProps) {
  const theme = useUSWDSTheme();
  const isHeading = variant.startsWith('h');
  const fontSize = isHeading
    ? headingSizes[variant as USAHeadingLevel]
    : variant === 'lead'
      ? theme.fontSizes.lg
      : variant === 'small'
        ? theme.fontSizes.sm
        : theme.fontSizes.body;
  const lineHeight = isHeading ? fontSize * 1.2 : theme.lineHeights.body;
  const textColor = color
    ? (theme.colors[color as keyof typeof theme.colors] ?? color)
    : theme.colors.ink;
  const fontWeight = isHeading ? '700' : '400';

  return (
    <Text
      {...props}
      numberOfLines={numberOfLines}
      style={[
        styles.base,
        {
          fontSize,
          lineHeight,
          color: textColor,
          fontWeight,
          textAlign: center ? 'center' : 'left',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {},
});

export const USATypography = memo(USATypographyInner);
