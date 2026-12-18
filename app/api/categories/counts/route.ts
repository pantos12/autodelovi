import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const runtime = 'edge';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('slug, parts_v2(count)')
      .order('sort_order');

    if (error) {
      return NextResponse.json({ counts: {} }, { headers: { 'Cache-Control': 'public, s-maxage=300' } });
    }

    const counts: Record<string, number> = {};
    for (const cat of data || []) {
      const c = (cat as any).parts_v2;
      counts[cat.slug] = Array.isArray(c) ? c[0]?.count ?? 0 : 0;
    }

    return NextResponse.json(
      { counts },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
    );
  } catch {
    return NextResponse.json({ counts: {} });
  }
}
