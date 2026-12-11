#!/usr/bin/env node
/**
 * new-deck.mjs — crea un deck nuevo a partir de la plantilla 000-base.
 *
 * Uso:
 *   node new-deck.mjs <NNN-slug> "Título del live" [opciones]
 *   node new-deck.mjs 002 "Título del live" --slug mi-live
 *
 * Opciones:
 *   --slug <slug>       Slug si el destino es solo el número.
 *   --title <texto>     Título cuando no se pasa como argumento.
 *   --short <texto>     shortTitle para el índice.
 *   --period <texto>    Período del live.
 *   --date <YYYY-MM-DD> Fecha de emisión planeada.
 *   --channel <texto>   Canal de emisión.
 *   --status <estado>   draft, review, ready, published o archived.
 *   --template <deck>   Plantilla de origen. Por defecto 000-base.
 *
 * No copia index.html, guion.md ni INDICE.md: se regeneran con deck:build.
 */

import {
  cpSync,
  existsSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { basename, join } from 'node:path';
import { DECKS_DIR, rel, slugify } from './lib/util.mjs';
import { STATUSES } from './lib/spec.mjs';

const GENERATED = new Set(['index.html', 'guion.md', 'INDICE.md', '.DS_Store', 'Thumbs.db']);

function usage(message) {
  const lines = [
    message ? `\n✖ ${message}\n` : '',
    'Uso:',
    '  npm run deck:new -- 002-mi-live "Título del live"',
    '  npm run deck:new -- 002 "Título del live" --slug mi-live',
    '',
    'Opciones: --period, --date, --channel, --status, --short, --template',
  ];
  console.error(lines.join('\n'));
  process.exit(2);
}

function parseArgs(argv) {
  const opts = { target: '', title: '', template: '000-base' };
  const positional = [];
  const flags = {
    '--slug': 'slug',
    '--title': 'title',
    '--short': 'short',
    '--period': 'period',
    '--date': 'date',
    '--channel': 'channel',
    '--status': 'status',
    '--promise': 'promise',
    '--audience': 'audience',
    '--template': 'template',
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (flags[arg]) {
      const value = argv[i + 1];
      if (value == null || value.startsWith('--')) usage(`Falta el valor de ${arg}.`);
      opts[flags[arg]] = value;
      i += 1;
    } else if (arg.startsWith('--')) {
      usage(`Opción desconocida: ${arg}.`);
    } else {
      positional.push(arg);
    }
  }

  opts.target = positional[0] || '';
  opts.title = opts.title || positional.slice(1).join(' ');
  return opts;
}

function parseTarget(target, slugFlag) {
  const raw = String(target || '').trim();
  if (!raw) usage('Falta el número o el nombre del deck.');

  const match = raw.match(/^(\d{1,3})(?:[-_ ](.+))?$/);
  if (!match) usage(`Destino inválido: "${raw}". Usa 002-mi-live o 002.`);

  const number = match[1].padStart(3, '0');
  const slug = slugify(slugFlag || match[2] || '');
  if (!slug) usage('Falta el slug. Usa 002-mi-live o agrega --slug.');
  return { number, slug, folder: `${number}-${slug}` };
}

function templateDeck(name) {
  const entry = readdirSync(DECKS_DIR)
    .map((entry) => join(DECKS_DIR, entry))
    .find((dir) => basename(dir) === name || basename(dir).startsWith(`${name}-`));
  if (!entry) usage(`No encontré la plantilla "${name}" en ${rel(DECKS_DIR)}.`);
  return entry;
}

function copyTemplate(source, destination) {
  cpSync(source, destination, {
    recursive: true,
    filter: (src) => !GENERATED.has(basename(src)),
  });
}

function writeReadme(file, meta) {
  const lines = [
    `# ${meta.number} · ${meta.shortTitle}`,
    '',
    `${meta.title}`,
    '',
    'Deck generado desde `deck.json`. No se edita el HTML a mano.',
    '',
    '## Build',
    '',
    '```bash',
    `npm run deck:build -- ${meta.number}`,
    `npm run deck:check -- ${meta.number}`,
    `npm run legibility:audit -- ${meta.number} --include-svg`,
    '```',
    '',
    '## Estado',
    '',
    `- Estado: ${meta.status} · versión 0.1.0`,
    `- Período: ${meta.period}`,
    `- Emisión planeada: ${meta.issueDate || 'por definir'}`,
    `- Canal: ${meta.channel}`,
    '',
    '## Siguiente',
    '',
    '1. Escribe la portada, la tesis, el recorrido y el cierre en `deck.json`.',
    '2. Registra cada cifra en `FUENTES.md`.',
    '3. Construye, valida y mide a 1366×768, 1024×768, 1920×1080 y 1366×1024,',
    '   en dark y light.',
    '4. Genera la miniatura si cambió la portada.',
    '',
  ];
  writeFileSync(file, lines.join('\n'), 'utf8');
}

function writeSources(file, meta) {
  const lines = [
    `# Fuentes — ${meta.number} ${meta.shortTitle}`,
    '',
    'Cada cifra que aparece en pantalla se registra aquí con fuente, fecha de',
    'consulta y fórmula cuando se calcula. Si una cifra cambia, se actualizan',
    'todas sus apariciones en `deck.json` y en esta hoja.',
    '',
    '## Cifras',
    '',
    '| Dato en pantalla | Valor | Fuente | Fecha |',
    '|---|---|---|---|',
    '| pendiente | pendiente | pendiente | pendiente |',
    '',
    '## Cómo se usa esta hoja',
    '',
    '1. La columna `Fuente` apunta al documento, informe o página oficial.',
    '2. La fecha es la de consulta, no la de publicación del estudio.',
    '3. Si una cifra se calcula, se escribe la fórmula y los insumos.',
    '4. La skill `vibloner-verificacion` revisa concepto, comando, secuencia y',
    '   cifra antes de que una lámina llegue al deck.',
    '',
  ];
  writeFileSync(file, lines.join('\n'), 'utf8');
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.title) usage('Falta el título del live.');

  const { number, slug, folder } = parseTarget(opts.target, opts.slug);
  const shortTitle = opts.short || opts.title;
  const title = /vibloner\s*$/i.test(opts.title) ? opts.title : `${opts.title} — vibloner`;
  const status = opts.status || 'draft';
  if (!STATUSES.includes(status)) {
    usage(`Estado desconocido: ${status}. Usa ${STATUSES.join(', ')}.`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const source = templateDeck(opts.template);
  const destination = join(DECKS_DIR, folder);
  if (existsSync(destination)) usage(`Ya existe ${rel(destination)}. Elige otro número o slug.`);

  copyTemplate(source, destination);

  const specFile = join(destination, 'deck.json');
  const spec = JSON.parse(readFileSync(specFile, 'utf8'));
  spec.slug = folder;
  spec.number = number;
  spec.title = title;
  spec.shortTitle = shortTitle;
  spec.subtitle = 'Bajada pendiente: una frase con la promesa y el resultado del live.';
  spec.meta = {
    ...spec.meta,
    status,
    version: '0.1.0',
    created: today,
    updated: today,
    audience: opts.audience || 'Público por definir. Español dominicano, tuteo.',
    promise: opts.promise || 'por definir',
    description: 'Bajada pendiente: una frase con la promesa y el resultado del live.',
    period: opts.period || 'por definir',
    channel: opts.channel || 'por definir',
    issueDate: opts.date || '',
  };

  const cover = spec.slides?.find((slide) => slide.type === 'cover');
  if (cover?.copy) {
    cover.copy.line1 = opts.title;
    cover.copy.line2 = 'en vivo';
  }

  writeFileSync(specFile, `${JSON.stringify(spec, null, 2)}\n`, 'utf8');

  const view = {
    number,
    folder,
    title,
    shortTitle,
    status,
    period: spec.meta.period,
    channel: spec.meta.channel,
    issueDate: spec.meta.issueDate,
  };
  writeReadme(join(destination, 'README.md'), view);
  writeSources(join(destination, 'FUENTES.md'), view);

  console.log(`\n✔ ${number} ${folder}: creado desde ${basename(source)}`);
  console.log(`  Deck:   ${rel(destination)}`);
  console.log(`  Estado: ${status} · versión 0.1.0`);
  console.log('\nSiguiente:');
  console.log(`  1. Edita ${rel(join(destination, 'deck.json'))}`);
  console.log(`  2. npm run deck:build -- ${number}`);
  console.log(`  3. npm run deck:check -- ${number}`);
  console.log(`  4. npm run legibility:audit -- ${number} --include-svg\n`);

}

main();
