import React, { useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import {
  USABanner,
  USAGrid,
  USATypography,
  USASiteAlert,
  USAAlert,
  USASummaryBox,
  USACard,
  USAList,
  USAButton,
  useUSWDSTheme,
} from '@/uswds';

export default function HomeScreen() {
  const theme = useUSWDSTheme();
  const router = useRouter();
  const [dismissedAlert, setDismissedAlert] = useState(false);

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: theme.colors['base-lightest'] }]}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Government-style banner */}
      <USABanner
        label="Official website of an Advanced react-native-USWDS"
        description="Here’s how you know"
      />

      <USAGrid paddingX={2} paddingY={2}>
        <USATypography variant="h1" style={{ marginBottom: theme.units(1) }}>
          Regional Supply Office
        </USATypography>
        <USATypography variant="lead" style={{ marginBottom: theme.units(2) }}>
          Welcome to the District 7 Supply Hub. This dashboard helps facility managers track inventory, reorder supplies, and view delivery status across our five regional warehouses.
        </USATypography>

        {/* Dismissible site alert */}
        {!dismissedAlert && (
          <View style={{ marginBottom: theme.units(2) }}>
            <USASiteAlert
              variant="info"
              heading="System notice"
              onDismiss={() => setDismissedAlert(true)}
            >
              The quarterly inventory audit is scheduled for March 15–19. Please ensure all receiving paperwork is submitted by March 10 so counts can be reconciled on time.
            </USASiteAlert>
          </View>
        )}

        {/* Summary box with narrative */}
        <USASummaryBox
          heading="Key information"
          list={[
            'Warehouse 3 (North) will be closed for conveyor maintenance March 22–24.',
            'New vendors for office supplies and PPE are now in the catalog; use code NVP-2025 for first order.',
            'Annual reorder thresholds have been updated as of February 1.',
          ]}
          style={{ marginBottom: theme.units(2) }}
        >
          <USATypography variant="body">
            This month we processed 2,847 orders and fulfilled 98% within 48 hours. Low-stock alerts are down 12% compared to last quarter after adjusting reorder points for high-turnover items.
          </USATypography>
        </USASummaryBox>

        {/* Alerts showcase */}
        <USATypography variant="h2" style={{ marginBottom: theme.units(1) }}>
          Notices and updates
        </USATypography>
        <View style={styles.alertRow}>
          <USAAlert variant="success" heading="Audit complete" slim style={styles.alertCard}>
            Warehouse 1 and 2 cycle counts are complete. Variance under 0.5%.
          </USAAlert>
          <USAAlert variant="warning" heading="Backorder" slim style={styles.alertCard}>
            Ergonomic chair model EC-200 is on backorder; expected restock April 5.
          </USAAlert>
        </View>

        {/* Cards with quick actions */}
        <USATypography variant="h2" style={{ marginTop: theme.units(2), marginBottom: theme.units(1) }}>
          Quick actions
        </USATypography>
        <View style={styles.cardRow}>
          <USACard compact title="View inventory" style={styles.quickCard}>
            <USATypography variant="body" style={{ marginBottom: theme.units(1) }}>
              Tables, charts, and summaries by category and location.
            </USATypography>
            <USAButton size="small" onPress={() => router.push('/inventory')}>
              Open inventory
            </USAButton>
          </USACard>
          <USACard compact title="This week" style={styles.quickCard}>
            <USAList
              listStyle="unordered"
              items={[
                '12 pending approvals',
                '3 deliveries expected',
                '1 low-stock report due Friday',
              ]}
            />
          </USACard>
        </View>

        {/* Footer narrative */}
        <View style={{ marginTop: theme.units(3), paddingTop: theme.units(2), borderTopWidth: 1, borderTopColor: theme.colors['base-lighter'] }}>
          <USATypography variant="small" color="base">
            For questions about orders or catalog updates, contact the Supply Help Desk at advanced.promo. This site uses the U.S. Web Design System for consistent, accessible government style digital experiences.
          </USATypography>
        </View>
      </USAGrid>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 32 },
  alertRow: { gap: 12, marginBottom: 16 },
  alertCard: { flex: 1 },
  cardRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  quickCard: { minWidth: 260, flex: 1 },
});
