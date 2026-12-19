import type { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';

const BASE = 'https://autodelovi.sale';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE}/marketplace`, lastModified: new Date(), changeFrequency: 'hourly', priority: 0.9 },
    { url: `${BASE}/suppliers`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 },
    { url: `${BASE}/comparison`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/vehicle-selection`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/cart`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${BASE}/checkout`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ];

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return staticRoutes;

  const [partsRes, catsRes] = await Promise.all([
    supabase.from('parts_v2').select('id, slug, updated_at').eq('status', 'active').limit(5000),
    supabase.from('categories').select('id, slug, updated_at'),
  ]);

  const partRoutes: MetadataRoute.Sitemap = (partsRes.data ?? []).map((p) => ({
    url: `${BASE}/parts/${p.slug || p.id}`,
    lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const catRoutes: MetadataRoute.Sitemap = (catsRes.data ?? []).map((c) => ({
    url: `${BASE}/categories/${c.slug || c.id}`,
    lastModified: c.updated_at ? new Date(c.updated_at) : new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...catRoutes, ...partRoutes];
}
