#!/usr/bin/env node
// Validates every JSON-LD block emitted into dist/**/*.html: each block must be
// parseable JSON and carry the fields Google's rich-result parsers require for
// its @type. Run after `astro build` so dist/ reflects the current content.

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

const REQUIRED_FIELDS = {
  HowTo: ['@context', '@type', 'name', 'step'],
  FAQPage: ['@context', '@type', 'mainEntity'],
};

function collectHtmlFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...collectHtmlFiles(full));
    else if (entry.endsWith('.html')) out.push(full);
  }
  return out;
}

let checked = 0;
let errors = 0;

for (const file of collectHtmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];

  for (const [, raw] of blocks) {
    checked++;
    let data;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      console.error(`FAIL ${file}: invalid JSON in ld+json block — ${err.message}`);
      errors++;
      continue;
    }

    const type = data['@type'];
    const required = REQUIRED_FIELDS[type];
    if (!required) {
      console.error(`FAIL ${file}: unrecognized @type "${type}" — add it to REQUIRED_FIELDS or confirm it's expected`);
      errors++;
      continue;
    }

    for (const field of required) {
      const value = data[field];
      const missing = value === undefined || value === null || (Array.isArray(value) && value.length === 0);
      if (missing) {
        console.error(`FAIL ${file}: ${type} is missing required field "${field}"`);
        errors++;
      }
    }
  }
}

console.log(`Checked ${checked} JSON-LD block(s) across ${DIST}/`);
if (errors > 0) {
  console.error(`\n${errors} JSON-LD validation error(s) found.`);
  process.exit(1);
}
console.log('All JSON-LD blocks are valid.');
