// Receives the site's contact form and button clicks. Bound to a Google Sheet.
const OWNER = 'usfakbari@gmail.com';

function doPost(e) {
  const p = (e && e.parameter) || {};

  if (p.type === 'click') {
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
  if (!name || !email || !message) return reply(false);

  sheet('Messages', ['Date', 'Name', 'Email', 'Topic', 'Message']).appendRow([new Date(), name, email, topic, message]);
  try {
    MailApp.sendEmail({ to: OWNER, subject: 'Website contact: ' + topic, body: name + '\n' + email + '\n\n' + message });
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
