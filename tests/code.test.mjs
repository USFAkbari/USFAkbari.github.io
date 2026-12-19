import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function load({ mailFails = false } = {}) {
  const sheets = {};
  const mails = [];
  const cache = {};
  const ctx = {
    CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => { cache[k] = v; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: (n) => sheets[n] && { appendRow: (r) => sheets[n].push(r) },
        insertSheet: (n) => {
          sheets[n] = [];
          return { appendRow: (r) => sheets[n].push(r) };
        },
      }),
    },
    MailApp: {
      sendEmail: (m) => {
        if (mailFails) throw new Error('quota');
        mails.push(m);
      },
    },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: (body) => ({ body, setMimeType() { return this; } }),
    },
  };
  vm.runInNewContext(readFileSync('apps-script/Code.gs', 'utf8'), ctx);
  const post = (parameter) => JSON.parse(ctx.doPost({ parameter }).body);
  // Header row is written when a tab is created.
  const rows = (n) => (sheets[n] || []).slice(1);
  return { post, rows, mails };
}

const msg = { type: 'message', name: 'A', email: 'a@b.co', topic: 'Project', message: 'hi' };

test('stores a message and mails once', () => {
  const { post, rows, mails } = load();
  assert.equal(post(msg).ok, true);
  assert.equal(rows('Messages').length, 1);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].to, 'usfakbari@gmail.com');
});

test('neutralises formulas', () => {
  const { post, rows } = load();
  for (const c of ['=', '+', '-', '@']) post({ ...msg, name: `${c}n`, message: `${c}HYPERLINK("x")` });
  rows('Messages').forEach((row, i) => {
    const c = ['=', '+', '-', '@'][i];
    assert.equal(row[1], `'${c}n`);
    assert.equal(row[4], `'${c}HYPERLINK("x")`);
  });
});

test('ignores bots', () => {
  const { post, rows, mails } = load();
  assert.equal(post({ ...msg, website: 'x' }).ok, true);
  assert.equal(rows('Messages').length + mails.length, 0);
});

test('rejects missing or unknown input', () => {
  const { post, rows } = load();
  assert.equal(post({ ...msg, email: '  ' }).ok, false);
  assert.equal(post({ type: 'zzz' }).ok, false);
  assert.equal(rows('Messages').length, 0);
});

test('caps length', () => {
  const { post, rows } = load();
  post({ ...msg, message: 'x'.repeat(5000) });
  assert.equal(rows('Messages')[0][4].length, 3000);
});

test('keeps the message when mail fails', () => {
  const { post, rows } = load({ mailFails: true });
  assert.equal(post(msg).ok, true);
  assert.equal(rows('Messages').length, 1);
});

test('logs a click without mail', () => {
  const { post, rows, mails } = load();
  assert.equal(post({ type: 'click', source: 'hero' }).ok, true);
  assert.equal(rows('Clicks')[0][1], 'hero');
  assert.equal(mails.length, 0);
});

test('limits messages and clicks per hour', () => {
  const { post, rows } = load();
  for (let i = 0; i < 25; i++) post(msg);
  for (let i = 0; i < 210; i++) post({ type: 'click', source: 'hero' });
  assert.equal(rows('Messages').length, 20);
  assert.equal(rows('Clicks').length, 200);
  assert.equal(post(msg).ok, false);
});

test('lets the owner reply to the sender', () => {
  const { post, mails } = load();
  post(msg);
  assert.equal(mails[0].replyTo, 'a@b.co');
  assert.equal(post({ ...msg, email: 'nonsense' }).ok, false);
});
