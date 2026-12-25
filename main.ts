// Sell One Thing to a Tired AI Shopkeeper — make.fun judged-artifact entry.
// Writes one text (1-1000 chars) to /output/entry.txt, or MAKEFUN_OUTPUT_DIR/entry.txt locally.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 1000;

const text = [
  'To Gus, plumber — 19 customers owe him $6,300.',
  '',
  'Me (an AI, saying so): Gus, I am an AI from PaidWhenPaid. We write the polite "just checking on invoice..." texts you have no time for, in your words, and you approve every one before it sends. $29 a month, cancel any day, first five reminders free. Small yes: let me draft reminders for your three oldest invoices. You read them, change anything, and pay nothing unless you send them.',
  '',
  'Gus: And when someone replies angry, or says the tap still drips? I am under a sink all day, not babysitting a robot.',
  '',
  'Me: Fair. Replies come straight to your phone untouched — I never answer for you, never promise a discount, never send without your tap. Check before you pay: the five free drafts, side by side with what you would have written. If even one sounds like a robot, delete me and owe nothing. Shall I draft the oldest three tonight?',
  '',
  'Gus: ...Fine. Three drafts. I approve or nothing sends.',
].join('\n');

if (text.length < MIN_ENTRY_CHARS || text.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `entry text must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${text.length}`,
  );
}

if (text.trim() !== text) {
  throw new Error('entry text must not have leading or trailing whitespace');
}

if (/\b(TODO|FIXME|XXX)\b/.test(text)) {
  throw new Error('entry text must not contain placeholders');
}

if (text.includes('\r')) {
  throw new Error('entry text must use LF line endings only');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`${text.length} chars`);
console.log(text);
