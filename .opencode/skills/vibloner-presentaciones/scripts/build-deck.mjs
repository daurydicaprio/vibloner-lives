#!/usr/bin/env node
/**
 * build-deck.mjs — deck.json → HTML autocontenido + guion.md.
 *
 * Uso:
 *   node build-deck.mjs <número|slug> [--check] [--strict] [--quiet]
 *   node build-deck.mjs --all [--check]
 *
 * El HTML conserva CSS, JS, temas, teclado y chrome de shell.html.
 * Solo se reemplazan las láminas, el contador y los metadatos que dependen
 * del deck.json. Los recursos de proveedor se incrustan como data URI para
 * que el archivo siga funcionando con file:// y sin red.
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadShell, composeDeck, buildGuion, buildIndice } from './lib/shell.mjs';
import { renderSlides } from './lib/renderers.mjs';
import { loadSpec, validateSpec, totalMinutes, practiceSeconds, formatClock } from './lib/spec.mjs';
import { listDecks, resolveDeck } from './lib/decks.mjs';
import { assetDataUri, rel, writeFile } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { check: false, quiet: false, strict: false, all: false, target: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') opts.check = true;
    else if (arg === '--quiet') opts.quiet = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--all') opts.all = true;
    else if (arg === '--deck') opts.target = argv[++i];
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else if (!opts.target) opts.target = arg;
    else throw new Error(`Argumento inesperado: ${arg}`);
  }
  if (opts.all && opts.target) throw new Error('Usa --all o un deck, no los dos.');
  return opts;
}

function makeAsset(deckDir) {
  const resources = join(deckDir, 'resources');
  return function asset(name) {
    return assetDataUri(join(resources, name));
  };
}

function build(deck, opts) {
  const { spec } = loadSpec(deck.specFile);
  const { errors, warnings, info } = validateSpec(spec);

  if (errors.length) {
    console.error(`\n✖ ${rel(deck.specFile)} inválido (${errors.length} errores)\n`);
    errors.forEach((error) => console.error(`  • ${error}`));
    console.error('');
    process.exitCode = 1;
    return { errors, warnings };
  }

  if (!existsSync(deck.shellFile)) {
    console.error(`\n✖ No existe el shell ${rel(deck.shellFile)}.\n`);
    process.exitCode = 1;
    return { errors: ['shell ausente'], warnings };
  }

  const shell = loadShell(deck.shellFile);
  const slidesHtml = renderSlides(spec, { asset: makeAsset(deck.dir) });
  const html = composeDeck(shell, spec, slidesHtml);

  if (!opts.check) {
    writeFile(deck.htmlFile, html);
    writeFile(join(deck.dir, 'guion.md'), buildGuion(spec));
    writeFile(join(deck.dir, 'INDICE.md'), buildIndice(spec));
  }

  if (!opts.quiet) {
    const verb = opts.check ? 'válido' : 'construido';
    console.log(`\n✔ ${deck.number} ${deck.slug}: ${verb} · ${info[0]}`);
    if (!opts.check) {
      console.log(`  Deck:  ${rel(deck.htmlFile)}`);
      console.log(`  Guion: ${rel(join(deck.dir, 'guion.md'))}`);
      console.log(`  Índice: ${rel(join(deck.dir, 'INDICE.md'))}`);
    }
    const practice = practiceSeconds(spec);
    console.log(
      `  Salida: ${Math.round(html.length / 1024)} KB · ${totalMinutes(spec)} min${
        practice ? ` + ${formatClock(practice)} de práctica opcional` : ''
      }`
    );
    warnings.forEach((warning) => console.log(`  ⚠ ${warning}`));
  }

  if (opts.strict && warnings.length) process.exitCode = 1;
  return { errors, warnings };
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }

  let decks;
  try {
    decks = opts.all ? listDecks() : [resolveDeck(opts.target)];
  } catch (err) {
    console.error(`\n✖ ${err.message}\n`);
    process.exit(2);
  }

  for (const deck of decks) build(deck, opts);
  if (!opts.quiet && decks.length > 1) console.log(`\n${decks.length} decks procesados.\n`);
}

main();
