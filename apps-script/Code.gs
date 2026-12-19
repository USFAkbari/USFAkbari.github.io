// Receives the site's contact form and button clicks. Bound to a Google Sheet.
const OWNER = 'usfakbari@gmail.com';
// The URL is public, so cap how fast a script can fill the sheet or use up the mail quota.
const HOURLY_LIMIT = { message: 20, click: 200 };

function doPost(e) {
  const p = (e && e.parameter) || {};

  if (p.type === 'click') {
    if (!allow('click')) return reply(false);
    sheet('Clicks', ['Date', 'Source']).appendRow([new Date(), safeCell(p.source, 40)]);
    return reply(true);
  }
  if (p.type !== 'message') return reply(false);
  // Honeypot: people never see this field. Answer ok so bots learn nothing.
  if (p.website) return reply(true);

  const name = safeCell(p.name, 100);
  const email = safeCell(p.email, 200);
  const topic = safeCell(p.topic, 40);
  const message = safeCell(p.message, 3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) return reply(false);
  if (!allow('message')) return reply(false);

  sheet('Messages', ['Date', 'Name', 'Email', 'Topic', 'Message']).appendRow([new Date(), name, email, topic, message]);
  try {
    MailApp.sendEmail({ to: OWNER, replyTo: String(p.email).trim(), subject: 'Website contact: ' + topic, body: name + '\n' + email + '\n\n' + message });
  } catch (err) {
    // The daily mail quota can run out. The row is already saved.
  }
  return reply(true);
}

// Trims, caps the length, and stops Sheets from reading the text as a formula.
function safeCell(value, max) {
  const text = String(value || '').trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function allow(kind) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const cache = CacheService.getScriptCache();
    const key = kind + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(key)) || 0;
    if (count >= HOURLY_LIMIT[kind]) return false;
    cache.put(key, String(count + 1), 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function sheet(name, header) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const found = book.getSheetByName(name);
  if (found) return found;
  const created = book.insertSheet(name);
  created.appendRow(header);
  return created;
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
