import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Izbor vozila',
  description: 'Izaberite marku, model i godište vozila za pretragu kompatibilnih auto delova.',
  openGraph: {
    title: 'Izbor vozila - AutoDelovi.sale',
    description: 'Pronađite delove koji odgovaraju vašem automobilu — VIN dekodiranje ili ručni izbor.',
  },
};

export default function VehicleSelectionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
