// Run with: node --test lib/search-term.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { searchWords, ilikeFilters, intParam, numberParam } from './search-term.ts';

test('ordinary searches keep their words', () => {
  assert.deepEqual(searchWords('filter ulja'), ['filter', 'ulja']);
  assert.deepEqual(searchWords('  kočioni   diskovi '), ['kočioni', 'diskovi']);
});

test('part numbers and engines survive', () => {
  assert.deepEqual(searchWords('HU 719/7x'), ['HU', '719/7x']);
  assert.deepEqual(searchWords('W719-1000'), ['W719-1000']);
  assert.deepEqual(searchWords('golf 1.9 TDI'), ['golf', '1.9', 'TDI']);
});

test('a comma separates words instead of breaking the query', () => {
  assert.deepEqual(searchWords('filter, ulja'), ['filter', 'ulja']);
});

test('a term cannot add its own filter conditions', () => {
  const attempts = [
    'x%,price.gt.0',
    'x),or(status.eq.draft',
    'x",id.not.is.null,name.ilike."',
    'x\\,price.gt.0',
    '*',
  ];
  for (const attempt of attempts) {
    for (const filter of ilikeFilters(searchWords(attempt), ['name', 'brand'])) {
      const conditions = filter.split(',');
      assert.equal(conditions.length, 2, `${attempt} -> ${filter}`);
      assert.match(conditions[0], /^name\.ilike\.%[^,()"\\*%]+%$/);
      assert.match(conditions[1], /^brand\.ilike\.%[^,()"\\*%]+%$/);
    }
  }
});

test('only symbols, or nothing, gives no words', () => {
  for (const q of ['%%', '_', '*', ',()', '--', '', null, undefined]) {
    assert.deepEqual(searchWords(q), []);
  }
});

test('length and word count are capped', () => {
  assert.equal(searchWords('a '.repeat(500)).length, 6);
  assert.equal(searchWords('a'.repeat(500))[0].length, 100);
});

test('number parameters fall back instead of becoming NaN', () => {
  assert.equal(intParam('abc', 1, 1, 100), 1);
  assert.equal(intParam(null, 24, 1, 100), 24);
  assert.equal(intParam('-5', 1, 1, 100), 1);
  assert.equal(intParam('9999', 24, 1, 100), 100);
  assert.equal(numberParam('abc'), undefined);
  assert.equal(numberParam(null), undefined);
  assert.equal(numberParam('0'), 0);
});
