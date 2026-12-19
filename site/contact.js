// Contact form and contact-button tracking. See apps-script/README.md.
const CONTACT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxLdG8zGs1v2iSindqB6Q8I-LiwIMrzML6IQrzLOo9zFr785m1VHhNYPcrNnohhx4LBcA/exec';

function validateContact(fields) {
  const value = (key) => String(fields[key] || '').trim();
  const bad = [];
  if (!value('name')) bad.push('name');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) bad.push('email');
  if (!value('message')) bad.push('message');
  return bad;
}

const pending = new Map(); // One request per identical message.
const draft = {};

function sendContact(fields, { endpoint, fetch }) {
  if (!endpoint) return Promise.resolve(false);
  const body = new URLSearchParams({ ...fields, type: 'message' });
  const key = body.toString();
  if (!pending.has(key)) {
    const request = fetch(endpoint, { method: 'POST', body, signal: AbortSignal.timeout(20000) })
      .then((response) => response.json())
      .then((result) => result.ok === true)
      .catch(() => false)
      .finally(() => pending.delete(key));
    pending.set(key, request);
  }
  return pending.get(key);
}

const CONTACT_FORM = `
  <h2 id="sheetTitle">Contact me</h2>
  <p class="contact-lead">Tell me about your role or project. You can also email <a href="mailto:usfakbari@gmail.com">usfakbari@gmail.com</a>.</p>
  <form class="contact-form" id="contactForm" novalidate>
    <label>Name<input name="name" autocomplete="name" maxlength="100" required></label>
    <label>Email<input name="email" type="email" autocomplete="email" maxlength="200" required></label>
    <label>Topic<select name="topic"><option>Job offer</option><option>Project</option><option>Other</option></select></label>
    <label>Message<textarea name="message" rows="5" maxlength="3000" required></textarea></label>
    <label class="contact-trap" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
    <button class="btn btn-primary" type="submit">Send message</button>
    <p class="contact-status" role="status" aria-live="polite"></p>
  </form>`;

function openContact(source) {
  if (CONTACT_ENDPOINT) navigator.sendBeacon(CONTACT_ENDPOINT, new URLSearchParams({ type: 'click', source }));
  openSheet('Contact', CONTACT_FORM);
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', submitContact);
  // Closing the sheet rebuilds the form, so keep what the visitor typed.
  for (const [name, value] of Object.entries(draft)) form.elements[name].value = value;
  form.addEventListener('input', (event) => { draft[event.target.name] = event.target.value; });
  form.elements.name.focus({ preventScroll: true });
}

async function submitContact(event) {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector('.contact-status');
  const button = form.querySelector('button[type="submit"]');
  const fields = Object.fromEntries(new FormData(form));

  const bad = validateContact(fields);
  for (const name of ['name', 'email', 'message']) form.elements[name].setAttribute('aria-invalid', String(bad.includes(name)));
  if (bad.length) {
    status.textContent = 'Please check: ' + bad.join(', ') + '.';
    form.elements[bad[0]].focus();
    return;
  }

  button.disabled = true;
  status.textContent = 'Sending…';
  const sent = await sendContact(fields, { endpoint: CONTACT_ENDPOINT, fetch: window.fetch.bind(window) });
  button.disabled = false;
  if (sent) {
    form.reset();
    for (const name in draft) delete draft[name];
    status.textContent = 'Message sent. Thank you.';
  } else {
    status.textContent = 'Could not send. Email usfakbari@gmail.com instead.';
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-contact]');
    if (trigger) openContact(trigger.dataset.contact);
  });
}

if (typeof module !== 'undefined') module.exports = { CONTACT_ENDPOINT, validateContact, sendContact };
