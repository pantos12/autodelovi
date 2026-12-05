export const SHIPPING = {
  FREE_THRESHOLD: 10000,
  FLAT_RATE: 600,
  CURRENCY: 'RSD',
} as const;

export function getShippingCost(subtotal: number): number {
  return subtotal >= SHIPPING.FREE_THRESHOLD ? 0 : SHIPPING.FLAT_RATE;
}

export const STATIC_CATEGORIES = [
  { slug: 'motor', name: 'Motor', icon: '⚙️', description: 'Delovi za motor' },
  { slug: 'kocnice', name: 'Kocnice', icon: '🛑', description: 'Kočioni sistem' },
  { slug: 'elektronika', name: 'Elektronika', icon: '⚡', description: 'Elektronski delovi' },
  { slug: 'karoserija', name: 'Karoserija', icon: '🚗', description: 'Karoserijski delovi' },
  { slug: 'suspenzija', name: 'Suspenzija', icon: '🔧', description: 'Ovjesi i amortizeri' },
  { slug: 'transmisija', name: 'Transmisija', icon: '⚙️', description: 'Menjač i kvačilo' },
  { slug: 'ostalo', name: 'Ostalo', icon: '📦', description: 'Ostali delovi' },
] as const;

export const CAR_MAKES = [
  'Volkswagen', 'BMW', 'Mercedes', 'Audi', 'Opel',
  'Renault', 'Peugeot', 'Fiat', 'Toyota', 'Ford',
  'Skoda', 'Seat',
] as const;
