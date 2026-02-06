import React, { memo, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ViewStyle,
  Pressable,
  TextInput,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';

export type SortDirection = 'asc' | 'desc';

export interface USATableColumn<T = unknown> {
  key: string;
  header: string;
  width?: number | string;
  render?: (value: unknown, row: T) => React.ReactNode;
  /** Whether this column is sortable. Default true. */
  sortable?: boolean;
  /** Custom value for sorting (e.g. raw number). If not set, cell value is used. */
  sortValue?: (value: unknown, row: T) => string | number;
}

export interface USATableProps<T = Record<string, unknown>> {
  columns: USATableColumn<T>[];
  data: T[];
  /** Striped rows */
  striped?: boolean;
  /** Compact padding */
  compact?: boolean;
  /** Enable sortable column headers. Default true. */
  sortable?: boolean;
  /** Enable filter input above table. Default true. */
  filterable?: boolean;
  /** Placeholder for filter input */
  filterPlaceholder?: string;
  /** Controlled sort key (optional) */
  sortKey?: string | null;
  /** Controlled sort direction (optional) */
  sortDirection?: SortDirection;
  /** Called when user changes sort (optional; if not provided, table uses internal state) */
  onSort?: (key: string, direction: SortDirection) => void;
  /** Controlled filter value (optional) */
  filterValue?: string;
  /** Called when user changes filter (optional; if not provided, table uses internal state) */
  onFilterChange?: (value: string) => void;
  style?: ViewStyle;
}

function getComparable<T>(row: T, col: USATableColumn<T>, key: string): string | number {
  const value = (row as Record<string, unknown>)[key];
  if (col.sortValue) return col.sortValue(value, row);
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return value;
  return String(value ?? '');
}

function compare<T>(a: T, b: T, col: USATableColumn<T>, key: string, dir: SortDirection): number {
  const va = getComparable(a, col, key);
  const vb = getComparable(b, col, key);
  const na = typeof va === 'number';
  const nb = typeof vb === 'number';
  let cmp = 0;
  if (na && nb) cmp = va - vb;
  else cmp = String(va).localeCompare(String(vb), undefined, { numeric: true });
  return dir === 'asc' ? cmp : -cmp;
}

function matchesFilter<T>(row: T, columns: USATableColumn<T>[], filterValue: string): boolean {
  if (!filterValue.trim()) return true;
  const lower = filterValue.toLowerCase().trim();
  return columns.some((col) => {
    const value = (row as Record<string, unknown>)[col.key];
    const str = value != null ? String(value) : '';
    return str.toLowerCase().includes(lower);
  });
}

function USATableInner<T extends Record<string, unknown>>({
  columns,
  data,
  striped = true,
  compact = false,
  sortable: sortableEnabled = true,
  filterable = true,
  filterPlaceholder = 'Filter table…',
  sortKey: controlledSortKey,
  sortDirection: controlledSortDir,
  onSort,
  filterValue: controlledFilter,
  onFilterChange,
  style,
}: USATableProps<T>) {
  const theme = useUSWDSTheme();
  const [internalSortKey, setInternalSortKey] = useState<string | null>(null);
  const [internalSortDir, setInternalSortDir] = useState<SortDirection>('asc');
  const [internalFilter, setInternalFilter] = useState('');

  const isControlledSort = controlledSortKey !== undefined;
  const sortKey = isControlledSort ? controlledSortKey ?? null : internalSortKey;
  const sortDirection = isControlledSort ? (controlledSortDir ?? 'asc') : internalSortDir;

  const isControlledFilter = controlledFilter !== undefined;
  const filterValue = isControlledFilter ? controlledFilter : internalFilter;

  const handleSort = useCallback(
    (key: string) => {
      const col = columns.find((c) => c.key === key);
      if (!col || col.sortable === false || !sortableEnabled) return;
      const nextDir: SortDirection = sortKey === key && sortDirection === 'asc' ? 'desc' : 'asc';
      if (onSort) onSort(key, nextDir);
      else {
        setInternalSortKey(key);
        setInternalSortDir(nextDir);
      }
    },
    [columns, sortKey, sortDirection, sortableEnabled, onSort]
  );

  const handleFilterChange = useCallback(
    (value: string) => {
      if (onFilterChange) onFilterChange(value);
      else setInternalFilter(value);
    },
    [onFilterChange]
  );

  const filteredData = useMemo(() => {
    if (!filterValue.trim()) return data;
    return data.filter((row) => matchesFilter(row, columns, filterValue));
  }, [data, columns, filterValue]);

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return filteredData;
    return [...filteredData].sort((a, b) => compare(a, b, col, sortKey, sortDirection));
  }, [filteredData, sortKey, sortDirection, columns]);

  const padding = compact ? theme.units(1) : theme.units(1.5);

  const headerCellStyle = (col: USATableColumn<T>) => [
    styles.cell,
    { padding, minWidth: typeof col.width === 'number' ? col.width : 80 },
  ];

  const canSort = (col: USATableColumn<T>) =>
    sortableEnabled && col.sortable !== false;

  return (
    <Animated.View entering={FadeIn.duration(200)} style={[styles.wrapper, style]}>
      {filterable && (
        <View style={[styles.filterRow, { marginBottom: theme.units(1) }]}>
          <TextInput
            value={filterValue}
            onChangeText={handleFilterChange}
            placeholder={filterPlaceholder}
            placeholderTextColor={theme.colors.base}
            style={[
              styles.filterInput,
              {
                borderColor: theme.colors['base-light'],
                backgroundColor: theme.colors.white,
                color: theme.colors.ink,
                fontSize: theme.fontSizes.body,
                paddingHorizontal: theme.units(1.5),
                paddingVertical: theme.units(1),
                borderRadius: theme.radius[1],
              },
            ]}
            accessibilityLabel={filterPlaceholder}
            accessibilityRole="search"
          />
          {filterValue ? (
            <Text style={[styles.filterHint, { color: theme.colors.base, fontSize: theme.fontSizes.sm }]}>
              {sortedData.length} of {data.length} rows
            </Text>
          ) : null}
        </View>
      )}
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View style={[styles.table, { borderColor: theme.colors['base-lighter'] }]}>
          <View style={[styles.headRow, { backgroundColor: theme.colors['base-lightest'], borderBottomWidth: 2, borderBottomColor: theme.colors['base-light'] }]}>
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              const content = (
                <View style={styles.headerContent}>
                  <Text style={[styles.headerText, { color: theme.colors.ink, fontSize: theme.fontSizes.sm }]}>
                    {col.header}
                  </Text>
                  {canSort(col) && (
                    <Text style={[styles.sortIndicator, { color: theme.colors[isSorted ? 'primary' : 'base'] }]}>
                      {isSorted ? (sortDirection === 'asc' ? ' ↑' : ' ↓') : ' ⇅'}
                    </Text>
                  )}
                </View>
              );
              if (canSort(col)) {
                return (
                  <Pressable
                    key={col.key}
                    onPress={() => handleSort(col.key)}
                    style={({ pressed }) => [
                      ...headerCellStyle(col),
                      styles.sortableHeader,
                      pressed && { opacity: 0.8 },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={`Sort by ${col.header} ${isSorted ? (sortDirection === 'asc' ? 'ascending' : 'descending') : ''}`}
                    accessibilityState={{ selected: isSorted }}
                  >
                    {content}
                  </Pressable>
                );
              }
              return (
                <View key={col.key} style={headerCellStyle(col)}>
                  {content}
                </View>
              );
            })}
          </View>
          {sortedData.map((row, rowIndex) => (
            <View
              key={rowIndex}
              style={[
                styles.row,
                {
                  borderBottomWidth: 1,
                  borderBottomColor: theme.colors['base-lighter'],
                  backgroundColor: striped && rowIndex % 2 === 1 ? theme.colors['base-lightest'] : theme.colors.white,
                },
              ]}
            >
              {columns.map((col) => {
                const value = (row as Record<string, unknown>)[col.key];
                const content = col.render ? col.render(value, row) : (value as string);
                return (
                  <View key={col.key} style={[styles.cell, { padding, minWidth: typeof col.width === 'number' ? col.width : 80 }]}>
                    {typeof content === 'string' ? (
                      <Text style={[styles.cellText, { color: theme.colors.ink, fontSize: theme.fontSizes.body }]}>
                        {content}
                      </Text>
                    ) : (
                      content
                    )}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  filterRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  filterInput: { borderWidth: 1, minWidth: 200 },
  filterHint: {},
  table: { borderWidth: 1, borderRadius: 4 },
  headRow: { flexDirection: 'row' },
  row: { flexDirection: 'row' },
  cell: {},
  sortableHeader: { flexDirection: 'row', alignItems: 'center' },
  headerContent: { flexDirection: 'row', alignItems: 'center' },
  headerText: { fontWeight: '700' },
  sortIndicator: { fontSize: 10, marginLeft: 2 },
  cellText: {},
});

export const USATable = memo(USATableInner) as <T extends Record<string, unknown>>(p: USATableProps<T>) => React.ReactElement;
