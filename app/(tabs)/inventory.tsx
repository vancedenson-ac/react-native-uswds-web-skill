import React, { useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet, ActivityIndicator } from 'react-native';
import {
  USAGrid,
  USATypography,
  USACard,
  USATable,
  USATag,
  useUSWDSTheme,
  type USATableColumn,
} from '@/uswds';

import { getInventorySummary, getInventoryItems } from '@/lib/inventoryApi';
import type { InventorySummary, InventoryItem } from '@/lib/inventoryApi';
import { SummaryBarChart } from '@/components/SummaryBarChart';

export default function InventoryScreen() {
  const theme = useUSWDSTheme();
  const [summary, setSummary] = useState<InventorySummary | null>(null);
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([getInventorySummary(), getInventoryItems()])
      .then(([s, i]) => {
        if (!cancelled) {
          setSummary(s);
          setItems(i);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const tableColumns: USATableColumn<InventoryItem>[] = [
    { key: 'sku', header: 'SKU', width: 100 },
    { key: 'name', header: 'Product', width: 160 },
    { key: 'category', header: 'Category', width: 110 },
    { key: 'quantity', header: 'Qty', width: 70, sortValue: (v) => Number(v) ?? 0 },
    {
      key: 'unitCost',
      header: 'Unit $',
      width: 80,
      render: (v) => `$${Number(v).toFixed(2)}`,
      sortValue: (v) => Number(v) ?? 0,
    },
    {
      key: 'totalValue',
      header: 'Total $',
      width: 90,
      render: (v) => `$${Number(v).toFixed(2)}`,
      sortValue: (v) => Number(v) ?? 0,
    },
    {
      key: 'status',
      header: 'Status',
      width: 100,
      sortValue: (_, row) => (row.status === 'in_stock' ? 2 : row.status === 'low_stock' ? 1 : 0),
      render: (_, row) => {
        const variant = row.status === 'in_stock' ? 'success' : row.status === 'low_stock' ? 'warning' : 'error';
        const label = row.status === 'in_stock' ? 'In stock' : row.status === 'low_stock' ? 'Low' : 'Out';
        return <USATag variant={variant}>{label}</USATag>;
      },
    },
  ];

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors['base-lightest'] }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <USATypography variant="body" style={{ marginTop: theme.units(1) }}>
          Loading inventory…
        </USATypography>
      </View>
    );
  }

  const barItems = summary?.categories ?? [];

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: theme.colors['base-lightest'] }]}
      contentContainerStyle={styles.scrollContent}
    >
      <USAGrid paddingX={2} paddingY={2}>
        <USATypography variant="h1" style={{ marginBottom: theme.units(2) }}>
          Inventory overview
        </USATypography>

        {/* Summary cards */}
        <View style={styles.summaryRow}>
          <USACard compact title="Total items" style={styles.summaryCard}>
            <USATypography variant="h3" color="primary">
              {summary?.totalItems ?? 0}
            </USATypography>
          </USACard>
          <USACard compact title="Total value" style={styles.summaryCard}>
            <USATypography variant="h3" color="primary">
              ${(summary?.totalValue ?? 0).toLocaleString()}
            </USATypography>
          </USACard>
          <USACard compact title="Low stock" style={styles.summaryCard}>
            <USATypography variant="h3" color={summary?.lowStockCount ? 'error' : 'base'}>
              {summary?.lowStockCount ?? 0}
            </USATypography>
          </USACard>
        </View>

        {/* Bar chart summaries */}
        {barItems.length > 0 && (
          <>
            <View style={styles.chartSection}>
              <SummaryBarChart
                title="Items by category"
                items={barItems.map((c) => ({ label: c.name, value: c.count }))}
                valueLabel={(v) => String(v)}
              />
            </View>
            <View style={styles.chartSection}>
              <SummaryBarChart
                title="Value by category ($)"
                items={barItems.map((c) => ({ label: c.name, value: c.value }))}
                valueLabel={(v) => `$${v.toLocaleString()}`}
              />
            </View>
          </>
        )}

        {/* Inventory table */}
        <USATypography variant="h2" style={{ marginTop: theme.units(3), marginBottom: theme.units(1) }}>
          Inventory table
        </USATypography>
        <USATable columns={tableColumns} data={items} striped compact />
      </USAGrid>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  summaryCard: { minWidth: 140, flex: 1 },
  chartSection: { marginBottom: 24 },
});
