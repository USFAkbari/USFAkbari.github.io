import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync('site/index.html', 'utf8');

test('no outdated claims or al-folio credit', () => {
  assert.doesNotMatch(html, /kubernetes|\bCKA\b|typescript|15\+|zero unplanned|al-folio/i);
});

test('every local asset exists', () => {
  assert.doesNotMatch(html, /https:\/\/usfakbari\.github\.io\/assets/);
  const paths = [...html.matchAll(/['"](assets\/[^'"]+)['"]/g)].map((m) => m[1]);
  assert.ok(paths.length >= 8);
  for (const p of paths) assert.ok(existsSync(`site/${p}`), p);
});

test('old urls redirect to the new views', () => {
  const page = readFileSync('site/404.html', 'utf8');
  for (const route of ['cv', 'projects', 'repositories', 'transcripts']) assert.ok(page.includes(route), route);
});
