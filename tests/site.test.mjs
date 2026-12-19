import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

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
  const script = page.match(/<script>([\s\S]*?)<\/script>/)[1];
  const target = (pathname) => {
    let to;
    vm.runInNewContext(script, { location: { pathname, replace: (url) => { to = url; } } });
    return to;
  };
  assert.equal(target('/cv/'), '/#/cv');
  assert.equal(target('/projects/1_project/'), '/#/projects');
  assert.equal(target('/repositories'), '/#/repositories');
  assert.equal(target('/transcripts/'), '/#/transcripts');
  assert.equal(target('/news/announcement_1/'), '/#/updates');
  assert.equal(target('/nothing/'), '/');
});
