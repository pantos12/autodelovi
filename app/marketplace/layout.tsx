import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketplace',
  description: 'Pretražite 50,000+ auto delova od 200+ proverenih dobavljača u Srbiji. Filtrirajte po marki, kategoriji, ceni.',
  openGraph: {
    title: 'Marketplace - AutoDelovi.sale',
    description: 'Pretražite 50,000+ auto delova od proverenih dobavljača.',
  },
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
