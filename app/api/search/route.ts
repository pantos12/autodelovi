import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { searchWords, ilikeFilters, intParam, numberParam } from '@/lib/search-term';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.trim();
  const words = searchWords(q);
  if (!q || q.length < 2 || words.length === 0) return NextResponse.json({ data: [], meta: { total: 0 } });

  try {
    const page = intParam(searchParams.get('page'), 1, 1, 1000);
    const perPage = intParam(searchParams.get('per_page'), 20, 1, 50);
    const category = searchParams.get('category') ?? null;
    const minPrice = numberParam(searchParams.get('min_price')) ?? null;
    const maxPrice = numberParam(searchParams.get('max_price')) ?? null;
    const inStock = searchParams.get('in_stock') === 'true' ? true : null;

    const { data, error } = await supabase.rpc('search_parts', {
      query: words.join(' '), category_filter: category, min_price_filter: minPrice,
      max_price_filter: maxPrice, in_stock_filter: inStock, page_num: page, page_size: perPage,
    });

    if (error) {
      let fallback = supabase
        .from('parts_v2')
        .select('id,slug,name,brand,part_number,price,price_eur,stock_quantity,images,category_id,supplier_id', { count: 'exact' })
        .in('status', ['active','out_of_stock']);
      for (const filter of ilikeFilters(words, ['name', 'part_number', 'brand'])) {
        fallback = fallback.or(filter);
      }
      const { data: fb, count } = await fallback.range((page-1)*perPage, page*perPage-1);
      return NextResponse.json({ data: fb ?? [], meta: { total: count ?? 0, page, per_page: perPage } });
    }

    const total = data?.[0]?.total_count ?? 0;
    return NextResponse.json(
      { data: data ?? [], meta: { total, page, per_page: perPage, total_pages: Math.ceil(total/perPage), query: q } },
      { headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' } }
    );
  } catch (err) {
    console.error('[api/search]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
