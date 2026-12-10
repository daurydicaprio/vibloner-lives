#!/usr/bin/env node
/**
 * check-deck.mjs — valida que el HTML generado siga siendo fiel a deck.json.
 *
 * Uso:
 *   node check-deck.mjs <número|slug> [--strict] [--json]
 *
 * Comprueba láminas, teclas, títulos, fuentes, contador, metadatos y que el
 * guion no esté viejo. No modifica archivos. Solo usa Node estándar.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { resolveDeck } from './lib/decks.mjs';
import { loadSpec, validateSpec } from './lib/spec.mjs';
import { buildGuion } from './lib/shell.mjs';
import { rel } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { strict: false, json: false, target: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--strict') opts.strict = true;
    else if (arg === '--json') opts.json = true;
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else if (!opts.target) opts.target = arg;
    else throw new Error(`Argumento inesperado: ${arg}`);
  }
  return opts;
}

function decode(value) {
  return String(value ?? '')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match ? decode(match[1]) : '';
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const deck = resolveDeck(opts.target);
  const { spec } = loadSpec(deck.specFile);
  const { errors, warnings } = validateSpec(spec);

  if (!existsSync(deck.htmlFile)) {
    errors.push(`No existe ${rel(deck.htmlFile)}. Ejecuta npm run deck:build -- ${deck.number}.`);
  }

  const html = existsSync(deck.htmlFile) ? readFileSync(deck.htmlFile, 'utf8') : '';
  const sections = [...html.matchAll(/<section\b[^>]*class="[^"]*\bslide\b[^"]*"[^>]*>/g)].map((m) => m[0]);

  if (html) {
    if (sections.length !== spec.slides.length) {
      errors.push(`El HTML tiene ${sections.length} láminas y deck.json tiene ${spec.slides.length}.`);
    }
    const count = Math.min(sections.length, spec.slides.length);
    for (let i = 0; i < count; i += 1) {
      const slide = spec.slides[i];
      const tag = sections[i];
      const key = attr(tag, 'data-key');
      const title = attr(tag, 'data-title');
      const source = attr(tag, 'data-source');
      if (key !== slide.key) errors.push(`Lámina ${i + 1}: data-key "${key}" ≠ "${slide.key}".`);
      if (title !== slide.title) errors.push(`Lámina ${i + 1}: data-title "${title}" ≠ "${slide.title}".`);
      if (source !== slide.source) errors.push(`Lámina ${i + 1}: data-source no coincide.`);
    }

    const counter = html.match(/<span id="slideCounter">([^<]*)<\/span>/);
    const expectedCounter = `01 / ${String(spec.slides.length).padStart(2, '0')}`;
    if (!counter || counter[1].trim() !== expectedCounter) {
      errors.push(`Contador inicial "${counter ? counter[1].trim() : 'ausente'}" ≠ "${expectedCounter}".`);
    }

    if (html.includes('{{SLIDES}}')) errors.push('Quedó el marcador {{SLIDES}} sin reemplazar.');
    if (/<(?:img|source)[^>]+src="resources\//.test(html)) {
      errors.push('Hay recursos de proveedor sin incrustar (src="resources/…").');
    }
    if (!html.includes(`data-theme="${spec.theme}"`)) {
      warnings.push(`El HTML no declara data-theme="${spec.theme}".`);
    }
    if (!html.includes(`lang="${spec.lang}"`)) {
      warnings.push(`El HTML no declara lang="${spec.lang}".`);
    }

    const titleTag = html.match(/<title>([\s\S]*?)<\/title>/);
    if (!titleTag || decode(titleTag[1]) !== spec.title) {
      errors.push('<title> no coincide con deck.json.');
    }
    const description = html.match(/<meta name="description" content="([^"]*)" \/>/);
    if (!description || decode(description[1]) !== (spec.meta.description || spec.subtitle)) {
      warnings.push('La meta description no coincide con deck.json.');
    }
  }

  const guionFile = join(deck.dir, 'guion.md');
  if (!existsSync(guionFile)) {
    warnings.push('No existe guion.md. Se genera con npm run deck:build.');
  } else if (readFileSync(guionFile, 'utf8') !== buildGuion(spec)) {
    warnings.push('guion.md está viejo. Ejecuta npm run deck:build.');
  }

  if (!existsSync(join(deck.dir, 'FUENTES.md'))) {
    warnings.push('No existe FUENTES.md.');
  }

  if (opts.json) {
    console.log(JSON.stringify({ deck: deck.number, slug: deck.slug, errors, warnings }, null, 2));
  } else {
    console.log(`\n${deck.number} ${deck.slug}`);
    console.log(`  Láminas: ${sections.length} · estado: ${spec.meta.status || 'sin estado'} · versión: ${spec.meta.version || '—'}`);
    if (errors.length) {
      console.log(`\n✖ ${errors.length} error(es)`);
      errors.forEach((error) => console.log(`  • ${error}`));
    }
    if (warnings.length) {
      console.log(`\n⚠ ${warnings.length} advertencia(s)`);
      warnings.forEach((warning) => console.log(`  • ${warning}`));
    }
    if (!errors.length && !warnings.length) console.log('\n✔ Sin hallazgos.');
    console.log('');
  }

  if (errors.length) process.exit(1);
  if (opts.strict && warnings.length) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
