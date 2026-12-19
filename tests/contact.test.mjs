import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { validateContact, sendContact } = createRequire(import.meta.url)('../site/contact.js');
const fields = { name: 'A', email: 'a@b.co', topic: 'Project', message: 'hi', website: '' };
const answer = (ok) => async () => ({ json: async () => ({ ok }) });

test('validates the required fields', () => {
  assert.deepEqual(validateContact({ name: '', email: '', message: ' ' }), ['name', 'email', 'message']);
  assert.deepEqual(validateContact({ ...fields, email: 'a@b' }), ['email']);
  assert.deepEqual(validateContact(fields), []);
});

test('does nothing without an endpoint', async () => {
  let calls = 0;
  assert.equal(await sendContact(fields, { endpoint: '', fetch: async () => calls++ }), false);
  assert.equal(calls, 0);
});

test('reports failure and success', async () => {
  const offline = async () => { throw new TypeError('offline'); };
  assert.equal(await sendContact(fields, { endpoint: 'x', fetch: offline }), false);
  assert.equal(await sendContact(fields, { endpoint: 'x', fetch: answer(false) }), false);
  assert.equal(await sendContact(fields, { endpoint: 'x', fetch: answer(true) }), true);
});

test('sends once on a double click', async () => {
  const bodies = [];
  const fetch = async (url, init) => { bodies.push(init.body); return { json: async () => ({ ok: true }) }; };
  await Promise.all([sendContact(fields, { endpoint: 'x', fetch }), sendContact(fields, { endpoint: 'x', fetch })]);
  assert.equal(bodies.length, 1);
  assert.ok(bodies[0] instanceof URLSearchParams);
  assert.equal(bodies[0].get('type'), 'message');
});

test('a different message is not swallowed by one still in flight', async () => {
  const sent = [];
  const fetch = async (url, init) => { sent.push(init.body.get('message')); assert.ok(init.signal); return { json: async () => ({ ok: true }) }; };
  await Promise.all([sendContact(fields, { endpoint: 'x', fetch }), sendContact({ ...fields, message: 'second' }, { endpoint: 'x', fetch })]);
  assert.deepEqual(sent, ['hi', 'second']);
});
