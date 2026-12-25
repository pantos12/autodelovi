import { NextRequest, NextResponse } from 'next/server';
import { getParts } from '@/lib/supabase';
import { intParam, numberParam } from '@/lib/search-term';
import type { PartsQueryParams } from '@/lib/types';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params: PartsQueryParams = {
      q:         searchParams.get('q') ?? undefined,
      category:  searchParams.get('category') ?? undefined,
      make:      searchParams.get('make') ?? undefined,
      model:     searchParams.get('model') ?? undefined,
      year:      numberParam(searchParams.get('year')),
      supplier:  searchParams.get('supplier') ?? undefined,
      min_price: numberParam(searchParams.get('min_price')),
      max_price: numberParam(searchParams.get('max_price')),
      in_stock:  searchParams.get('in_stock') === 'true' ? true : undefined,
      sort:      (searchParams.get('sort') as any) ?? 'newest',
      page:      intParam(searchParams.get('page'), 1, 1, 1000),
      per_page:  intParam(searchParams.get('per_page'), 24, 1, 100),
    };
    const result = await getParts(params);
    return NextResponse.json(
      { data: result.parts, meta: { total: result.total, page: result.page, per_page: result.per_page, total_pages: result.total_pages } },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } }
    );
  } catch (err) {
    console.error('[api/parts]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
