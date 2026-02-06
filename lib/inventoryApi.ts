/**
 * Inventory API — stubbed for demo. Replace with real fetch/API calls.
 */

export interface InventorySummary {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  categories: { name: string; count: number; value: number }[];
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  unitCost: number;
  totalValue: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

const MOCK_SUMMARY: InventorySummary = {
  totalItems: 847,
  totalValue: 124_350,
  lowStockCount: 23,
  categories: [
    { name: 'Electronics', count: 312, value: 58_200 },
    { name: 'Office', count: 245, value: 28_100 },
    { name: 'Furniture', count: 98, value: 22_400 },
    { name: 'Supplies', count: 192, value: 15_650 },
  ],
};

const MOCK_ITEMS: InventoryItem[] = [
  { id: '1', sku: 'ELEC-001', name: 'Laptop Stand', category: 'Electronics', quantity: 45, unitCost: 89.99, totalValue: 4049.55, status: 'in_stock' },
  { id: '2', sku: 'ELEC-002', name: 'USB-C Hub', category: 'Electronics', quantity: 3, unitCost: 49.99, totalValue: 149.97, status: 'low_stock' },
  { id: '3', sku: 'OFF-001', name: 'Desk Organizer', category: 'Office', quantity: 120, unitCost: 24.99, totalValue: 2998.8, status: 'in_stock' },
  { id: '4', sku: 'OFF-002', name: 'Stapler Set', category: 'Office', quantity: 0, unitCost: 12.5, totalValue: 0, status: 'out_of_stock' },
  { id: '5', sku: 'FURN-001', name: 'Ergonomic Chair', category: 'Furniture', quantity: 18, unitCost: 299, totalValue: 5382, status: 'in_stock' },
  { id: '6', sku: 'SUP-001', name: 'Printer Paper (ream)', category: 'Supplies', quantity: 200, unitCost: 4.99, totalValue: 998, status: 'in_stock' },
  { id: '7', sku: 'ELEC-003', name: 'Monitor Arm', category: 'Electronics', quantity: 2, unitCost: 79, totalValue: 158, status: 'low_stock' },
  { id: '8', sku: 'SUP-002', name: 'Pens (box)', category: 'Supplies', quantity: 85, unitCost: 8.5, totalValue: 722.5, status: 'in_stock' },
];

/** Stub: fetch inventory summary. Replace with real API call. */
export async function getInventorySummary(): Promise<InventorySummary> {
  await delay(400);
  return { ...MOCK_SUMMARY };
}

/** Stub: fetch inventory items (paginated in real API). Replace with real API call. */
export async function getInventoryItems(): Promise<InventoryItem[]> {
  await delay(500);
  return [...MOCK_ITEMS];
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
