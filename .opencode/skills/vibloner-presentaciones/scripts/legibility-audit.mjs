#!/usr/bin/env node
/**
 * legibility-audit.mjs — auditoría de texto pequeño en láminas.
 *
 * Uso:
 *   node legibility-audit.mjs <número|slug|--all> [--threshold 12] [--json] [--strict]
 *
 * Mide el tamaño renderizado a 1366×768 y reporta cualquier texto funcional
 * por debajo del umbral. No cuenta las fuentes al pie ni el chrome: esas
 * excepciones están permitidas.
 *
 * `--strict` incluye los SVG y usa el código de salida 1 si hay hallazgos:
 * es la puerta de calidad. Sin `--strict` el audit es informativo.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { listDecks, resolveDeck } from './lib/decks.mjs';
import { projectRoot, rel } from './lib/util.mjs';

function parseArgs(argv) {
  const opts = { all: false, threshold: 12, json: false, strict: false, includeSvg: false, target: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--all') opts.all = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--strict') opts.strict = true;
    else if (arg === '--include-svg') opts.includeSvg = true;
    else if (arg === '--threshold') opts.threshold = Number(argv[++i]);
    else if (arg.startsWith('--')) throw new Error(`Opción desconocida: ${arg}`);
    else if (!opts.target) opts.target = arg;
    else throw new Error(`Argumento inesperado: ${arg}`);
  }
  if (!opts.all && !opts.target) throw new Error('Falta el deck. Usa 001, el slug o --all.');
  if (!Number.isFinite(opts.threshold) || opts.threshold <= 0) throw new Error('Umbral inválido.');
  if (opts.strict) opts.includeSvg = true;
  return opts;
}

function findChromium() {
  for (const bin of ['chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable']) {
    const res = spawnSync('which', [bin], { encoding: 'utf8' });
    if (res.status === 0) return res.stdout.trim();
  }
  throw new Error('No encontré Chromium. Instala chromium o google-chrome.');
}

const STATIC_CSS = `<style id="legibility-static">
*, *::before, *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0s !important;
  transition-delay: 0s !important;
  opacity: 1 !important;
  visibility: visible !important;
}
.slide { display: flex !important; opacity: 1 !important; transform: none !important; }
</style>`;

function measureScript(threshold, includeSvg) {
  return `<script>
(function () {
  const THRESHOLD = ${threshold};
  const INCLUDE_SVG = ${includeSvg ? 'true' : 'false'};
  const SKIP = '.footnote, .source-line, .sr-only, .kbd, .hint-inline, .dots, .topbar, .bottombar, .modal, .blackout, .progress-bar, .sprite';
  function directText(el) {
    return Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent)
      .join(' ')
      .replace(/\\s+/g, ' ')
      .trim();
  }
  function go(index) {
    try {
      if (typeof window.deckGoTo === 'function') window.deckGoTo(index);
      else if (typeof goTo === 'function') goTo(index);
    } catch (err) { /* deck sin navegación */ }
  }
  function run() {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const out = { viewport: { width: innerWidth, height: innerHeight }, threshold: THRESHOLD, slides: [] };
    for (let i = 0; i < slides.length; i += 1) {
      go(i);
      void document.body.offsetHeight;
      const slide = slides[i];
      const rows = [];
      for (const el of slide.querySelectorAll('*')) {
        if (el.closest(SKIP)) continue;
        const tag = el.tagName.toLowerCase();
        if (['script','style','img','path','rect','circle','line','polyline','polygon','use','defs','clippath','mask'].includes(tag)) continue;
        if (!INCLUDE_SVG && el.closest('svg')) continue;
        const text = directText(el);
        if (!text) continue;
        let px = parseFloat(getComputedStyle(el).fontSize);
        if (el.closest('svg')) {
          const ctm = el.getScreenCTM();
          if (ctm) px *= Math.hypot(ctm.a, ctm.b);
        }
        if (!Number.isFinite(px) || px >= THRESHOLD) continue;
        rows.push({ tag, cls: el.getAttribute('class') || '', px: Math.round(px * 10) / 10, text: text.slice(0, 120) });
      }
      out.slides.push({ index: i + 1, title: slide.dataset.title || '', rows });
    }
    const pre = document.createElement('pre');
    pre.id = 'legibility-output';
    pre.textContent = encodeURIComponent(JSON.stringify(out));
    document.body.appendChild(pre);
  }
  run();
})();
</script>`;
}

function runChromium(chromium, file, threshold, includeSvg) {
  const html = readFileSync(file, 'utf8')
    .replace('</head>', `${STATIC_CSS}\n</head>`)
    .replace('</body>', `${measureScript(threshold, includeSvg)}\n</body>`);
  const dir = join(projectRoot, '.qa', 'legibility');
  mkdirSync(dir, { recursive: true });
  const harness = join(dir, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.html`);
  writeFileSync(harness, html);
  const res = spawnSync(chromium, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
    '--force-device-scale-factor=1', '--force-prefers-reduced-motion',
    '--window-size=1366,768', '--virtual-time-budget=6000',
    '--run-all-compositor-stages-before-draw', '--dump-dom',
    pathToFileURL(harness).href,
  ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 90000 });
  const dump = res.stdout || '';
  const match = dump.match(/<pre id="legibility-output">([^<]*)<\/pre>/);
  if (!match) {
    throw new Error(`Chromium no devolvió medición (salió con ${res.status}). ${(res.stderr || '').slice(-300)}`);
  }
  return JSON.parse(decodeURIComponent(match[1]));
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const chromium = findChromium();
  const decks = opts.all ? listDecks() : [resolveDeck(opts.target)];

  const report = [];
  for (const deck of decks) {
    if (!deck.htmlFile) continue;
    const data = runChromium(chromium, deck.htmlFile, opts.threshold, opts.includeSvg);
    const slides = data.slides
      .map((slide) => ({ ...slide, count: slide.rows.length }))
      .filter((slide) => slide.count > 0);
    const total = slides.reduce((sum, slide) => sum + slide.count, 0);
    report.push({ deck: `${deck.number}-${deck.slug}`, total, slides });
  }

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    const grand = report.reduce((sum, deck) => sum + deck.total, 0);
    console.log(`\nTexto funcional por debajo de ${opts.threshold}px (1366×768)`);
    console.log('! = menos de 10px (crítico). Fuentes al pie y chrome excluidos.');
    if (!opts.includeSvg) console.log('SVG de gráficos excluido; usa --include-svg para medirlo.\n');
    for (const deck of report) {
      console.log(`${deck.deck}: ${deck.total}`);
      for (const slide of deck.slides) {
        console.log(`  ${String(slide.index).padStart(2, '0')} · ${slide.title} (${slide.count})`);
        for (const row of slide.rows.slice(0, 8)) {
          const cls = row.cls ? `.${row.cls.split(/\s+/).join('.')}` : row.tag;
          const flag = row.px < 10 ? '!' : ' ';
          console.log(`     ${flag}${String(row.px).padStart(5)}px  ${cls}  "${row.text}"`);
        }
        if (slide.rows.length > 8) console.log(`        … ${slide.rows.length - 8} más`);
      }
    }
    console.log(`\nTotal: ${grand} texto(s) pequeño(s).`);
    console.log('Regla y excepciones: references/legibilidad.md\n');
  }

  if (opts.strict && report.some((deck) => deck.total > 0)) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error(`\n✖ ${err.message}\n`);
  process.exit(2);
}
