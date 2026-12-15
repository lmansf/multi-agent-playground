// Museum wiring check: a quick, shared stand-in for the step 8 checklist.
// Run from the repo root:  npm install  then  npm test
// (or: node tests/wiring-check.mjs). Needs jsdom, which package.json lists.
// It is a DOM check, not a visual one: it can't tell you how the page looks.
import { readFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const html = readFileSync(new URL('../museum/index.html', import.meta.url), 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push(String(e.message || e)));
const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom;
const doc = window.document;

let failed = 0, passed = 0;
function check(ok, label) {
  if (ok) { passed++; } else { failed++; console.log('FAIL  ' + label); }
}

await new Promise(r => setTimeout(r, 200));
check(errors.length === 0, 'page loads without script errors' + (errors.length ? ': ' + errors.join(' | ') : ''));

// Unique ids.
const ids = [...doc.querySelectorAll('[id]')].map(e => e.id);
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
check(dupes.length === 0, 'no duplicate ids' + (dupes.length ? ': ' + [...new Set(dupes)].join(', ') : ''));

// Every in-page link lands somewhere.
for (const a of doc.querySelectorAll('a[href^="#"]')) {
  const target = a.getAttribute('href').slice(1);
  check(target === '' || doc.getElementById(target), `link ${a.getAttribute('href')} has a target`);
}

// Step 8: map stops, in page order, one return link per card.
const cards = [...doc.querySelectorAll('main section.card')];
const stops = [...doc.querySelectorAll('#museum-map a[href^="#"]')].map(a => a.getAttribute('href').slice(1));
check(JSON.stringify(stops) === JSON.stringify(cards.map(c => c.id)),
  'Pocket Map lists every card once, in page order');
for (const c of cards) {
  const n = c.querySelectorAll('.card-map-return a.map-return').length;
  check(n === 1, `#${c.id} has exactly one "Back to the Pocket Map" link (found ${n})`);
}

// Step 8 for exhibits: Guestbook line, souvenir, footer credit.
const exhibits = cards.filter(c => /^Exhibit \d+/.test(c.querySelector('.exhibit-no')?.textContent || ''));
const guestOptions = [...doc.querySelectorAll('#guestExhibit option')].map(o => o.textContent);
const souvenirs = doc.querySelectorAll('#gift-shop [data-gift]').length;
const footer = doc.querySelector('footer')?.textContent || '';
for (const c of exhibits) {
  const no = c.querySelector('.exhibit-no').textContent.trim();
  check(guestOptions.some(t => t.startsWith(no)), `${no} is in the Guestbook list`);
  check(footer.includes(no), `${no} is credited in the footer`);
}
check(souvenirs >= exhibits.length, `Gift Shop has a souvenir per exhibit (${souvenirs} souvenirs, ${exhibits.length} exhibits)`);

// Basic accessibility: every control has a name a screen reader can read.
for (const b of doc.querySelectorAll('button')) {
  const name = (b.getAttribute('aria-label') || b.textContent).trim();
  check(name, `button ${b.id || b.outerHTML.slice(0, 60)} has a readable name`);
  check(b.getAttribute('type') === 'button', `button ${b.id || name} has type="button"`);
}
for (const el of doc.querySelectorAll('input, select, textarea')) {
  const labelled = (el.id && doc.querySelector(`label[for="${el.id}"]`)) || el.getAttribute('aria-label') || el.closest('label');
  check(labelled, `${el.tagName.toLowerCase()}#${el.id} has a label`);
}
for (const el of doc.querySelectorAll('[role="img"]')) {
  check(el.getAttribute('aria-label'), `role="img" element ${el.id || ''} has an aria-label`);
}

// Smoke test: press every enabled button a few times; nothing should throw.
const before = errors.length;
for (let round = 0; round < 3; round++) {
  for (const b of doc.querySelectorAll('button')) {
    if (!b.disabled) b.click();
  }
  await new Promise(r => setTimeout(r, 50));
}
check(errors.length === before, 'pressing every button three times raises no errors' +
  (errors.length > before ? ': ' + errors.slice(before).join(' | ') : ''));

window.close();
console.log(`${passed} passed, ${failed} failed (${exhibits.length} exhibits, ${cards.length} cards)`);
process.exit(failed ? 1 : 0);
