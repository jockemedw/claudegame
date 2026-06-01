// Validates the curated level data: every tip is interactive, bilingual,
// and well-formed. Run with: node scripts/validate-levels.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(__dirname, '../src/data/levels.js'), 'utf8');

// The data module is self-contained (only uses its local L() helper), so we
// can evaluate it directly after stripping the ES module exports.
const transformed =
  src.replace(/export const/g, 'const').replace(/export function/g, 'function') +
  '\nreturn { LEVELS, STR };';
const { LEVELS } = new Function(transformed)();

const KINDS = ['before_after', 'reveal', 'code', 'choice'];
const errors = [];
const seenIds = new Set();

function isPair(v) {
  return v && typeof v === 'object' && typeof v.en === 'string' && typeof v.sv === 'string'
    && v.en.trim() && v.sv.trim();
}

function checkDemo(id, demo) {
  if (!demo) { errors.push(`${id}: no demo (every tip must be interactive)`); return; }
  if (!KINDS.includes(demo.kind)) { errors.push(`${id}: unknown demo kind "${demo.kind}"`); return; }
  if (demo.kind === 'before_after') {
    for (const f of ['before', 'after', 'responseBefore', 'responseAfter']) {
      if (!isPair(demo[f])) errors.push(`${id}: before_after.${f} missing or not bilingual`);
    }
  } else if (demo.kind === 'reveal') {
    if (!isPair(demo.q)) errors.push(`${id}: reveal.q missing/not bilingual`);
    if (!isPair(demo.a)) errors.push(`${id}: reveal.a missing/not bilingual`);
  } else if (demo.kind === 'code') {
    if (!isPair(demo.q)) errors.push(`${id}: code.q missing/not bilingual`);
    if (typeof demo.a !== 'string' || !demo.a.trim()) errors.push(`${id}: code.a must be a non-empty string`);
  } else if (demo.kind === 'choice') {
    if (!isPair(demo.q)) errors.push(`${id}: choice.q missing/not bilingual`);
    if (!isPair(demo.explanation)) errors.push(`${id}: choice.explanation missing/not bilingual`);
    const opts = demo.options || [];
    if (opts.length < 2 || opts.length > 4) errors.push(`${id}: choice needs 2–4 options (has ${opts.length})`);
    const correct = opts.filter(o => o.correct).length;
    if (correct !== 1) errors.push(`${id}: choice must have exactly one correct option (has ${correct})`);
    opts.forEach((o, i) => { if (!isPair(o.text)) errors.push(`${id}: choice option ${i} text not bilingual`); });
  }
}

const summary = [];
for (const lv of LEVELS) {
  if (!isPair(lv.title)) errors.push(`level ${lv.id}: title not bilingual`);
  let must = 0, nice = 0;
  const kinds = {};
  for (const tip of lv.tips) {
    if (seenIds.has(tip.id)) errors.push(`duplicate tip id: ${tip.id}`);
    seenIds.add(tip.id);
    if (!isPair(tip.title)) errors.push(`${tip.id}: title not bilingual`);
    if (!isPair(tip.summary)) errors.push(`${tip.id}: summary not bilingual`);
    if (tip.type === 'must_know') must++; else if (tip.type === 'nice_to_have') nice++;
    else errors.push(`${tip.id}: unknown type "${tip.type}"`);
    if (tip.steps) tip.steps.forEach((s, i) => { if (!isPair(s)) errors.push(`${tip.id}: step ${i} not bilingual`); });
    checkDemo(tip.id, tip.demo);
    if (tip.demo) kinds[tip.demo.kind] = (kinds[tip.demo.kind] || 0) + 1;
  }
  const kindStr = Object.entries(kinds).map(([k, n]) => `${k}:${n}`).join(' ');
  summary.push(`Level ${lv.id} "${lv.title.en}": ${lv.tips.length} tips (${must} must / ${nice} nice) — ${kindStr}`);
}

console.log('\n' + summary.join('\n') + '\n');
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map(e => '  - ' + e).join('\n'));
  process.exit(1);
}
console.log('✓ All tips are interactive, bilingual and well-formed.\n');
