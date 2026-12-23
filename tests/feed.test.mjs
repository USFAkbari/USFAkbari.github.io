import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { githubEntries, resumeEntries, mergeFeed } from '../scripts/update-feed.mjs';

const ev = (type, repo, created_at, payload = {}) => ({ id: `${type}-${created_at}`, type, repo: { name: repo }, created_at, payload });

test('github: new repo, release and grouped pushes; site pushes stay quiet', () => {
  const out = githubEntries([
    ev('PushEvent', 'USFAkbari/DnsMnager', '2026-12-20T10:00:00Z', { size: 2, distinct_size: 2, commits: [{ message: 'a' }, { message: 'fix: upstream check\n\nbody' }] }),
    ev('PushEvent', 'USFAkbari/DnsMnager', '2026-12-20T08:00:00Z', { size: 1, distinct_size: 1, commits: [{ message: 'older' }] }),
    ev('PushEvent', 'USFAkbari/usfakbari.github.io', '2026-12-20T09:00:00Z', { size: 1 }),
    ev('CreateEvent', 'USFAkbari/NewTool', '2026-12-18T09:00:00Z', { ref_type: 'repository', description: 'A tool' }),
    ev('CreateEvent', 'USFAkbari/NewTool', '2026-12-18T09:05:00Z', { ref_type: 'branch' }),
    ev('ReleaseEvent', 'USFAkbari/NewTool', '2026-12-19T09:00:00Z', { action: 'published', release: { tag_name: 'v1.0', html_url: 'https://github.com/USFAkbari/NewTool/releases/v1.0' } }),
    ev('WatchEvent', 'someone/else', '2026-12-19T09:00:00Z'),
  ]);
  const byId = Object.fromEntries(out.map((e) => [e.id, e]));
  assert.equal(out.length, 3);
  assert.equal(byId['gh-push-USFAkbari/DnsMnager-2026-12-20'].text, 'Pushed 3 commits to');
  assert.equal(byId['gh-push-USFAkbari/DnsMnager-2026-12-20'].detail, 'fix: upstream check');
  assert.equal(byId['gh-create-USFAkbari/NewTool'].detail, 'A tool');
  assert.equal(byId['gh-release-USFAkbari/NewTool-v1.0'].text, 'Released v1.0 of');
});

test('github: push payloads without commit details still produce an entry', () => {
  const [e] = githubEntries([ev('PushEvent', 'USFAkbari/X', '2026-12-20T10:00:00Z', { ref: 'refs/heads/main', head: 'abc' })]);
  assert.equal(e.text, 'Pushed updates to');
  assert.equal(e.link.url, 'https://github.com/USFAkbari/X');
});

test('resume: current job is announced once, past jobs are not', () => {
  const out = resumeEntries({
    work: [
      { name: 'Bina Ofogh Nazer (Titek)', position: 'DevOps Engineer', location: 'Iran', startDate: '2026-10' },
      { name: 'Old Co', position: 'Engineer', startDate: '2024-04', endDate: '2025-01' },
    ],
    meta: { lastModified: '2026-12-22T22:55:08-05:00' },
  });
  assert.deepEqual(out.map((e) => e.id), ['resume-job-bina-ofogh-nazer-titek-2026-10', 'resume-update-2026-12-22']);
  assert.equal(out[0].date, '2026-10-01');
  assert.equal(out[0].precision, 'month');
});

test('merge: keeps hand edits, adds new ids, newest first, hidden entries stay hidden', () => {
  const existing = [
    { id: 'a', date: '2026-01-01', source: 'manual', text: 'edited by hand' },
    { id: 'b', date: '2026-02-01', source: 'github', text: 'x', hidden: true },
  ];
  const merged = mergeFeed(existing, [
    { id: 'a', date: '2026-01-01', source: 'manual', text: 'generated' },
    { id: 'b', date: '2026-02-01', source: 'github', text: 'x' },
    { id: 'c', date: '2026-03-01', source: 'github', text: 'new' },
  ]);
  assert.deepEqual(merged.map((e) => e.id), ['c', 'a', 'b']);
  assert.equal(merged[1].text, 'edited by hand');
  assert.equal(merged[2].hidden, true);
});

test('merge: cap drops the oldest generated entries but never manual ones', () => {
  const gen = Array.from({ length: 5 }, (_, i) => ({ id: `g${i}`, date: `2026-0${i + 1}-01`, source: 'github', text: '' }));
  const merged = mergeFeed([{ id: 'm', date: '2020-01-01', source: 'manual', text: '' }], gen, 3);
  assert.deepEqual(merged.map((e) => e.id), ['g4', 'g3', 'g2', 'm']);
});

test('the published feed and resume files are valid', () => {
  const feed = JSON.parse(readFileSync('site/data/updates.json', 'utf8'));
  assert.ok(Array.isArray(feed.entries) && feed.entries.length > 0);
  for (const e of feed.entries) {
    assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, e.id);
    assert.ok(e.id && e.text, JSON.stringify(e));
    if (e.link) assert.match(e.link.url, /^(https:\/\/|#\/)/, e.id);
  }
  const resume = JSON.parse(readFileSync('site/data/resume.json', 'utf8'));
  assert.ok(resume.basics.name);
  assert.equal(resume.basics.phone, undefined, 'the public resume.json must not carry the phone number');
});

test('the page reads the feed file instead of a hard-coded list', () => {
  const html = readFileSync('site/index.html', 'utf8');
  assert.match(html, /data\/updates\.json/);
  assert.doesNotMatch(html, /const NEWS = \[/);
});
