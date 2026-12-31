import { supabaseAdmin } from '@/lib/supabase';

const BASE = 'https://autodelovi.sale';

const CATEGORIES = ['motor', 'kocnice', 'elektronika', 'karoserija', 'suspenzija', 'transmisija', 'ostalo'];

export default async function sitemap() {
  const staticPages = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1 },
    { url: `${BASE}/marketplace`, lastModified: new Date(), changeFrequency: 'hourly' as const, priority: 0.9 },
    { url: `${BASE}/suppliers`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE}/vehicle-selection`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${BASE}/comparison`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.6 },
  ];

  const categoryPages = CATEGORIES.map(slug => ({
    url: `${BASE}/categories/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  let partPages: { url: string; lastModified: Date; changeFrequency: 'weekly'; priority: number }[] = [];
  try {
    const { data } = await supabaseAdmin
      .from('parts')
      .select('id, slug, updated_at')
      .order('updated_at', { ascending: false })
      .limit(5000);

    if (data) {
      partPages = data.map(part => ({
        url: `${BASE}/parts/${part.slug || part.id}`,
        lastModified: new Date(part.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }));
    }
  } catch {}

  return [...staticPages, ...categoryPages, ...partPages];
}
