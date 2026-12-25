// Turns what a visitor typed into words that are safe to put inside a
// PostgREST filter string or a Postgres tsquery.
//
// PostgREST reads , ( ) " \ and * inside .or() as part of the filter, not as
// text, so a raw search term could add its own conditions or break the query.
// Escaping only the LIKE wildcards (% _ \) does not stop that.
// Dots, slashes and dashes stay, because part numbers and engines need them
// (HU 719/7x, 1.9 TDI, W719-1000).

const UNSAFE = /[,()"'\\*%_&|!:<>\u0000-\u001f]/g;
const MAX_LENGTH = 100;
const MAX_WORDS = 6;

export function searchWords(input: string | null | undefined): string[] {
  if (!input) return [];
  return input
    .slice(0, MAX_LENGTH)
    .replace(UNSAFE, ' ')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word))
    .slice(0, MAX_WORDS);
}

// One .or() argument per word. Chaining them means every word must match
// somewhere, in any of the given columns.
export function ilikeFilters(words: string[], columns: string[]): string[] {
  return words.map((word) => columns.map((col) => `${col}.ilike.%${word}%`).join(','));
}

// parseInt/parseFloat return NaN for junk like ?page=abc, which breaks the query.
export function intParam(value: string | null, fallback: number, min: number, max: number): number {
  const n = Number.parseInt(value ?? '', 10);
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : fallback;
}

export function numberParam(value: string | null): number | undefined {
  const n = Number.parseFloat(value ?? '');
  return Number.isFinite(n) ? n : undefined;
}
