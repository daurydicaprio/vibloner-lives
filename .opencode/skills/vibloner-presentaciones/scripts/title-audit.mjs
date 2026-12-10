#!/usr/bin/env node
/**
 * title-audit.mjs — audita titulares y bajadas de un deck de vibloner.
 *
 * Uso:
 *   node title-audit.mjs <número|slug> [--strict] [--json]
 *   node title-audit.mjs --all [--strict] [--json]
 *
 * Revisa longitud, dos puntos, doble pregunta, punto final, mayúsculas de
 * énfasis, clickbait, adjetivos vacíos, títulos repetidos y bajadas que
 * repiten el titular. No modifica archivos. Solo usa Node estándar.
 */

import { resolveDeck, listDecks } from './lib/decks.mjs';
import { loadSpec } from './lib/spec.mjs';

const IDEAL_TITLE = 60;
const MAX_TITLE = 75;
const IDEAL_SUB = 90;
const MAX_SUB = 110;

const ACRONYMS = new Set([
  'HTTP', 'HTTPS', 'HTML', 'JSON', 'CNAME', 'DKIM', 'DMARC', 'SPF', 'AAAA',
  'SQL', 'PHP', 'API', 'UFW', 'VPS', 'DNS', 'SSH', 'TCO', 'CPU', 'RAM', 'SSL',
  'TLS', 'CDN', 'MX', 'TXT', 'OS', 'IP', 'WEB', 'SSD', 'GPU', 'USB',
]);

const CLICKBAIT = [
  'el verdadero', 'la verdadera', 'la trampa', 'lo que nadie', 'nadie te dice',
  'esto es lo que', 'increíble', 'increible', 'brutal', 'el mejor', 'la mejor',
  'revolucionario', 'definitivo', 'mágico', 'magico', 'secreto', 'truco',
];

function parseArgs(argv) {
  const opts = { strict: false, json: false, all: false, target: '' };
  for (const arg of argv) {
    if (arg === '--strict') opts.strict = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--all') opts.all = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else if (!opts.target) opts.target = arg;
    else throw new Error(`Argumento inesperado: ${arg}`);
  }
  return opts;
}

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function texts(slide) {
  const copy = slide.copy || {};
  if (slide.type === 'cover') {
    const lines = [copy.line1, copy.line2].filter(Boolean);
    return { title: lines.join(' '), parts: lines, sub: '', kind: 'cover' };
  }
  if (slide.type === 'closing') {
    const line = [copy.line, copy.accent].filter(Boolean).join(' ');
    return { title: line, parts: line ? [line] : [], sub: '', kind: 'closing' };
  }
  return { title: copy.title || '', parts: [copy.title || ''], sub: copy.sub || '', kind: 'slide' };
}

function auditSlide(slide, seenTitles) {
  const issues = [];
  const { title, parts, sub, kind } = texts(slide);
  const label = `Lámina ${slide.key} (${slide.type})`;

  if (!title.trim()) {
    issues.push({ level: 'error', label, message: 'No tiene titular.' });
    return issues;
  }

  for (const part of parts) {
    if (part.length > MAX_TITLE) {
      issues.push({ level: 'error', label, message: `Titular de ${part.length} caracteres (máx. ${MAX_TITLE}): “${part}”.` });
    } else if (part.length > IDEAL_TITLE) {
      issues.push({ level: 'warning', label, message: `Titular de ${part.length} caracteres (ideal ≤ ${IDEAL_TITLE}): “${part}”.` });
    }
  }

  if (kind !== 'cover' && kind !== 'closing') {
    if (title.includes(':')) {
      issues.push({ level: 'error', label, message: `Titular con dos puntos: “${title}”.` });
    }
    if ((title.match(/\?/g) || []).length > 1) {
      issues.push({ level: 'error', label, message: `Titular con doble pregunta: “${title}”.` });
    }
    if (title.startsWith('¿') && !title.includes('?')) {
      issues.push({ level: 'error', label, message: `Titular abre interrogación y no la cierra: “${title}”.` });
    }
    if (/\.\s*$/.test(title)) {
      issues.push({ level: 'error', label, message: `Titular con punto final: “${title}”.` });
    }
    if (/\.\s+\S/.test(title)) {
      issues.push({ level: 'warning', label, message: `Titular con dos oraciones; considera partir la idea: “${title}”.` });
    }
  }

  const caps = title.match(/\b[A-ZÁÉÍÓÚÑ]{4,}\b/g) || [];
  for (const word of caps) {
    if (!ACRONYMS.has(word)) {
      issues.push({ level: 'error', label, message: `Mayúsculas de énfasis: “${word}” en “${title}”.` });
    }
  }

  const lower = normalize(title);
  for (const phrase of CLICKBAIT) {
    if (lower.includes(normalize(phrase))) {
      issues.push({ level: 'error', label, message: `Frase de clickbait o adjetivo vacío: “${phrase}”.` });
    }
  }

  const key = normalize(title);
  if (key && seenTitles.has(key)) {
    issues.push({ level: 'error', label, message: `Titular repetido con la lámina ${seenTitles.get(key)}: “${title}”.` });
  } else if (key) {
    seenTitles.set(key, slide.key);
  }

  if (sub) {
    if (sub.length > MAX_SUB) {
      issues.push({ level: 'error', label, message: `Bajada de ${sub.length} caracteres (máx. ${MAX_SUB}).` });
    } else if (sub.length > IDEAL_SUB) {
      issues.push({ level: 'warning', label, message: `Bajada de ${sub.length} caracteres (ideal ≤ ${IDEAL_SUB}).` });
    }
    if (normalize(sub) === key || (key.length >= 20 && normalize(sub).includes(key))) {
      issues.push({ level: 'warning', label, message: 'La bajada repite el titular.' });
    }
    if (/\.\s*$/.test(sub) && normalize(sub).replace(/\.$/, '') === key) {
      issues.push({ level: 'warning', label, message: 'La bajada es el titular con punto final.' });
    }
  }

  return issues;
}

function auditDeck(record) {
  const { spec } = loadSpec(record.specFile);
  const seenTitles = new Map();
  const issues = [];
  for (const slide of spec.slides) issues.push(...auditSlide(slide, seenTitles));
  return { record, issues };
}

function printDeck({ record, issues }) {
  console.log(`\n${record.number} ${record.slug}`);
  console.log(`  Láminas: ${record.spec.slides.length} · estado: ${record.status || 'sin estado'} · versión: ${record.version || '—'}`);
  if (!issues.length) {
    console.log('\n✔ Sin hallazgos de título.');
    return;
  }
  const errors = issues.filter((i) => i.level === 'error');
  const warnings = issues.filter((i) => i.level === 'warning');
  console.log(`\n${errors.length ? '✖' : '!'} ${errors.length} error(es), ${warnings.length} aviso(s)`);
  for (const issue of issues) {
    const mark = issue.level === 'error' ? '✖' : '!';
    console.log(`  ${mark} ${issue.label}: ${issue.message}`);
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.all && opts.target) throw new Error('Usa --all o un deck, no ambos.');

  const records = opts.all
    ? listDecks()
    : [resolveDeck(opts.target)];

  if (!records.length) throw new Error('No hay decks para auditar.');

  const results = records.map(auditDeck);
  const errors = results.reduce((n, r) => n + r.issues.filter((i) => i.level === 'error').length, 0);
  const warnings = results.reduce((n, r) => n + r.issues.filter((i) => i.level === 'warning').length, 0);

  if (opts.json) {
    console.log(JSON.stringify({
      decks: results.map(({ record, issues }) => ({ deck: record.number, slug: record.slug, issues })),
      errors,
      warnings,
    }, null, 2));
  } else {
    results.forEach(printDeck);
    console.log(`\nTotal: ${errors} error(es), ${warnings} aviso(s).`);
    if (errors || (opts.strict && warnings)) {
      console.log('Titulares: revisa references/titles.md.');
      process.exitCode = 1;
    }
  }

  if (errors || (opts.strict && warnings)) process.exitCode = 1;
}

main();
