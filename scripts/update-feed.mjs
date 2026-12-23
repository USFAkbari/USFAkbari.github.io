// Builds site/data/updates.json, the list behind "Recent updates" and the Updates page.
//
//   node scripts/update-feed.mjs            fetch GitHub activity and merge it in
//   node scripts/update-feed.mjs --offline  only merge resume changes (no network)
//
// Sources, merged by id so nothing is added twice and old entries are kept:
//   - manual   entries written by hand in updates.json (LinkedIn news, talks, anything)
//   - resume   site/data/resume.json (synced from the resume repo): new jobs, CV updates
//   - github   public activity of GITHUB_USER: new repositories, releases, pushes
// The GitHub events API only returns the last 90 days, so the file is the history.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const CONFIG = {
  user: 'USFAkbari',
  // Pushes to these repositories are not announced (the site itself and its syncs).
  quietPushRepos: ['usfakbari.github.io'],
  maxEntries: 60,
};

const FEED = 'site/data/updates.json';
const RESUME = 'site/data/resume.json';

const repoLink = (full) => ({ label: full.split('/')[1], url: `https://github.com/${full}` });
const day = (iso) => iso.slice(0, 10);
const firstLine = (s = '') => s.split('\n')[0].trim().slice(0, 120);

/** GitHub public events -> feed entries. Pushes are grouped per repository per day. */
export function githubEntries(events, { user = CONFIG.user, quietPushRepos = CONFIG.quietPushRepos } = {}) {
  const out = [];
  const pushes = new Map();
  const quiet = new Set(quietPushRepos.map((r) => `${user}/${r}`.toLowerCase()));
  for (const e of events) {
    const repo = e.repo?.name;
    if (!repo || !e.created_at) continue;
    const p = e.payload || {};
    if (e.type === 'CreateEvent' && p.ref_type === 'repository') {
      out.push({ id: `gh-create-${repo}`, date: day(e.created_at), source: 'github', kind: 'repo',
        text: 'Created a new repository', link: repoLink(repo),
        ...(p.description ? { detail: p.description } : {}) });
    } else if (e.type === 'PublicEvent') {
      out.push({ id: `gh-public-${repo}`, date: day(e.created_at), source: 'github', kind: 'repo',
        text: 'Open-sourced', link: repoLink(repo) });
    } else if (e.type === 'ReleaseEvent' && (p.action === 'published' || p.action === 'released')) {
      const r = p.release || {};
      out.push({ id: `gh-release-${repo}-${r.tag_name || e.id}`, date: day(r.published_at || e.created_at),
        source: 'github', kind: 'release', text: `Released ${r.name || r.tag_name || 'a new version'} of`,
        link: { label: repo.split('/')[1], url: r.html_url || repoLink(repo).url } });
    } else if (e.type === 'PushEvent' && !quiet.has(repo.toLowerCase())) {
      const key = `${repo}|${day(e.created_at)}`;
      const g = pushes.get(key) || { repo, date: day(e.created_at), commits: 0, known: true, message: '' };
      if (Array.isArray(p.commits)) g.commits += p.distinct_size ?? p.commits.length;
      else if (typeof p.size === 'number') g.commits += p.size;
      else g.known = false;
      // Events arrive newest first, so the first message seen is the latest one.
      if (!g.message && Array.isArray(p.commits) && p.commits.length) g.message = firstLine(p.commits.at(-1).message);
      pushes.set(key, g);
    }
  }
  for (const g of pushes.values()) {
    const n = g.known && g.commits > 0 ? `${g.commits} commit${g.commits === 1 ? '' : 's'}` : 'updates';
    out.push({ id: `gh-push-${g.repo}-${g.date}`, date: g.date, source: 'github', kind: 'push',
      text: `Pushed ${n} to`, link: repoLink(g.repo), ...(g.message ? { detail: g.message } : {}) });
  }
  return out;
}

/** resume.json (JSON Resume) -> feed entries: the current job(s), one per CV update day.
 *  Only jobs without an end date are announced; once announced, an entry stays. */
export function resumeEntries(resume) {
  const out = [];
  for (const w of resume?.work || []) {
    if (!w.startDate || !w.name || w.endDate) continue;
    const date = w.startDate.length === 7 ? `${w.startDate}-01` : w.startDate;
    const slug = w.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    out.push({ id: `resume-job-${slug}-${w.startDate}`, date, precision: w.startDate.length === 7 ? 'month' : 'day',
      source: 'resume', kind: 'job',
      text: `Joined ${w.name}${w.position ? ` as ${w.position}` : ''}${w.location ? `, ${w.location}` : ''}.`,
      ...(w.url ? { link: { label: w.url.replace(/^https?:\/\//, ''), url: w.url } } : {}) });
  }
  const changed = resume?.meta?.lastModified;
  if (changed) {
    out.push({ id: `resume-update-${day(changed)}`, date: day(changed), source: 'resume', kind: 'cv',
      text: 'Updated my CV.', link: { label: 'View CV', url: '#/cv' } });
  }
  return out;
}

/** Old entries win (so hand edits stick); new ids are added; newest first; capped. */
export function mergeFeed(existing, incoming, max = CONFIG.maxEntries) {
  const byId = new Map(existing.map((e) => [e.id, e]));
  for (const e of incoming) if (!byId.has(e.id)) byId.set(e.id, e);
  const all = [...byId.values()].filter((e) => !e.hidden);
  const hidden = [...byId.values()].filter((e) => e.hidden);
  all.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.id.localeCompare(b.id)));
  // Manual entries are never dropped by the cap; hidden ones stay so they are not re-added.
  const kept = all.filter((e, i) => i < max || e.source === 'manual');
  return [...kept, ...hidden];
}

async function fetchEvents(user) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'usfakbari-site-feed' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const events = [];
  for (let page = 1; page <= 3; page++) {
    const res = await fetch(`https://api.github.com/users/${user}/events/public?per_page=100&page=${page}`, { headers });
    if (!res.ok) throw new Error(`GitHub events: HTTP ${res.status}`);
    const batch = await res.json();
    events.push(...batch);
    if (batch.length < 100) break;
  }
  return events;
}

async function main() {
  const offline = process.argv.includes('--offline');
  const feed = existsSync(FEED) ? JSON.parse(readFileSync(FEED, 'utf8')) : { entries: [] };
  const incoming = [];
  if (existsSync(RESUME)) incoming.push(...resumeEntries(JSON.parse(readFileSync(RESUME, 'utf8'))));
  if (!offline) {
    try {
      incoming.push(...githubEntries(await fetchEvents(CONFIG.user)));
    } catch (err) {
      // A GitHub outage must not stop the site from deploying: keep the current feed.
      console.warn(`GitHub activity skipped: ${err.message}`);
    }
  }
  const entries = mergeFeed(feed.entries, incoming);
  const before = JSON.stringify(feed.entries);
  if (JSON.stringify(entries) === before) {
    console.log('updates.json unchanged');
    return;
  }
  const next = { updated: new Date().toISOString(), entries };
  writeFileSync(FEED, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`updates.json: ${entries.length} entries (${entries.length - feed.entries.length >= 0 ? '+' : ''}${entries.length - feed.entries.length})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
