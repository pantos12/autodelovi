import type { MetadataRoute } from 'next';
import { supabaseAdmin } from '@/lib/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://autodelovi.sale';

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${base}/marketplace`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${base}/suppliers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/vehicle-selection`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/comparison`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 },
  ];

  const categories = ['motor', 'kocnice', 'elektronika', 'karoserija', 'suspenzija', 'transmisija', 'ostalo'];
  const categoryPages: MetadataRoute.Sitemap = categories.map(slug => ({
    url: `${base}/categories/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.7,
  }));

  let partPages: MetadataRoute.Sitemap = [];
  try {
    const { data: parts } = await supabaseAdmin
      .from('parts_v2')
      .select('slug, id, updated_at')
      .in('status', ['active', 'out_of_stock'])
      .order('updated_at', { ascending: false })
      .limit(5000);

    if (parts) {
      partPages = parts.map(p => ({
        url: `${base}/parts/${p.slug || p.id}`,
        lastModified: new Date(p.updated_at),
        changeFrequency: 'daily' as const,
        priority: 0.8,
      }));
    }
  } catch {}

  return [...staticPages, ...categoryPages, ...partPages];
}
