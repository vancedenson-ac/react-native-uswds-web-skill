import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useUSWDSTheme } from '@/uswds';

export interface BarItem {
  label: string;
  value: number;
}

interface SummaryBarChartProps {
  title: string;
  items: BarItem[];
  valueLabel?: (value: number) => string;
}

export function SummaryBarChart({ title, items, valueLabel = (v) => String(v) }: SummaryBarChartProps) {
  const theme = useUSWDSTheme();
  const maxValue = useMemo(() => Math.max(...items.map((i) => i.value), 1), [items]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        card: {
          backgroundColor: theme.colors.white,
          borderRadius: theme.radius[2],
          padding: theme.units(2),
          borderWidth: 1,
          borderColor: theme.colors['base-lighter'],
        },
        title: {
          fontSize: theme.fontSizes.lg,
          fontWeight: '700',
          color: theme.colors.ink,
          marginBottom: theme.units(1.5),
        },
        row: {
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: theme.units(1.5),
          gap: theme.units(1),
        },
        label: {
          fontSize: theme.fontSizes.sm,
          color: theme.colors.ink,
          width: 100,
        },
        barTrack: {
          flex: 1,
          height: 24,
          backgroundColor: theme.colors['base-lightest'],
          borderRadius: theme.radius['05'],
          overflow: 'hidden',
          justifyContent: 'center',
        },
        bar: {
          height: '100%',
          minWidth: 4,
          borderRadius: theme.radius['05'],
          backgroundColor: theme.colors.primary,
        },
        value: {
          fontSize: theme.fontSizes.sm,
          fontWeight: '600',
          color: theme.colors.base,
          width: 72,
          textAlign: 'right',
        },
      }),
    [theme]
  );

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {items.map((item) => {
        const widthPct = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
        return (
          <View key={item.label} style={styles.row}>
            <Text style={styles.label} numberOfLines={1}>
              {item.label}
            </Text>
            <View style={styles.barTrack}>
              <View style={[styles.bar, { width: `${widthPct}%` }]} />
            </View>
            <Text style={styles.value}>{valueLabel(item.value)}</Text>
          </View>
        );
      })}
    </View>
  );
}
