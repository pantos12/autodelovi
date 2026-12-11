import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marketplace - Svi Auto Delovi | AutoDelovi.sale',
  description: 'Pretražite 50,000+ auto delova od 200+ proverenih dobavljača u Srbiji. Filtrirajte po marki, kategoriji i dostupnosti. VW, BMW, Mercedes, Audi, Opel.',
  openGraph: {
    title: 'Marketplace - AutoDelovi.sale',
    description: 'Pretražite hiljade auto delova od proverenih dobavljača u Srbiji.',
  },
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
