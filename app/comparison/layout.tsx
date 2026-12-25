import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Poređenje delova',
  description: 'Uporedite cene i specifikacije auto delova od različitih dobavljača.',
  openGraph: {
    title: 'Poređenje delova - AutoDelovi.sale',
    description: 'Uporedite do 3 auto dela po ceni, brendu i dostupnosti.',
  },
};

export default function ComparisonLayout({ children }: { children: React.ReactNode }) {
  return children;
}
