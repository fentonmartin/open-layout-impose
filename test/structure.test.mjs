// Structural checks for index.html: no external network dependencies,
// every local file it references exists, and every inline script parses.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');

test('no external script or stylesheet is loaded', () => {
  const external = [...html.matchAll(/<(script|link)[^>]*(?:src|href)="(https?:\/\/[^"]+)"/g)].map((m) => m[2]);
  assert.deepEqual(external, []);
});

test('every local src and href points to an existing file', () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"#?][^"]*)"/g)]
    .map((m) => m[1])
    .filter((r) => !/^(https?:|data:|mailto:|blob:)/.test(r));
  const missing = refs.filter((r) => !existsSync(join(root, r)));
  assert.deepEqual(missing, []);
});

test('every inline script parses', () => {
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(blocks.length > 0, 'expected at least one inline script');
  blocks.forEach((code, i) => {
    assert.doesNotThrow(() => new Function(code), `inline script ${i + 1} has a syntax error`);
  });
});

test('the page is bilingual (Indonesian default, English switch)', () => {
  assert.match(html, /<html lang="(id|en)"/);
  assert.ok(html.includes('data-id='), 'expected Indonesian text with data-id');
  assert.ok(html.includes('data-en='), 'expected English text with data-en');
});
