import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketplace - Svi Auto Delovi',
  description: 'Pretražite 50,000+ auto delova od 200+ proverenih dobavljača u Srbiji. Filtrirajte po marki, kategoriji i ceni.',
  openGraph: {
    title: 'Marketplace | AutoDelovi.sale',
    description: 'Pretražite 50,000+ auto delova sa real-time proverom zaliha.',
  },
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
