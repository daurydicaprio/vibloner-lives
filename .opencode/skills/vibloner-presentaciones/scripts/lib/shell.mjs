/**
 * Shell del deck: extrae head + CSS + chrome + JS de shell.html y lo
 * recompone con las láminas generadas desde deck.json.
 *
 * El CSS y el JS no se duplican: viven una sola vez en el shell del deck.
 */

import { readFileSync } from 'node:fs';
import { esc } from './renderers.mjs';
import { totalMinutes } from './spec.mjs';
import { pad2 } from './util.mjs';

export { totalMinutes };

export function loadShell(file) {
  const html = readFileSync(file, 'utf8');
  const marker = '{{SLIDES}}';
  const at = html.indexOf(marker);
  if (at < 0) throw new Error(`No se encontró ${marker} en ${file}`);
  return {
    file,
    prefix: html.slice(0, at),
    suffix: html.slice(at + marker.length),
  };
}

function socialTitle(spec) {
  const cover = spec.slides.find((slide) => slide.type === 'cover');
  if (!cover) return spec.shortTitle;
  return [cover.copy.line1, cover.copy.line2].filter(Boolean).join(' ');
}

export function composeDeck(shell, spec, slidesHtml) {
  const title = socialTitle(spec);
  const description = spec.meta.description || spec.subtitle;

  let prefix = shell.prefix;
  prefix = prefix.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(spec.title)}</title>`);
  prefix = prefix.replace(/lang="[^"]*"/, `lang="${esc(spec.lang)}"`);
  prefix = prefix.replace(/data-theme="[^"]*"/, `data-theme="${esc(spec.theme)}"`);
  prefix = prefix.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(description)}" />`
  );
  prefix = prefix.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${esc(title)}" />`
  );
  prefix = prefix.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(description)}" />`
  );
  prefix = prefix.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${esc(title)}" />`
  );
  prefix = prefix.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${esc(description)}" />`
  );
  prefix = prefix.replace(
    /<meta property="og:image:alt" content="[^"]*" \/>/,
    `<meta property="og:image:alt" content="Live ${pad2(Number(spec.number) || 0)}: ${esc(title)}" />`
  );
  prefix = prefix.replace(
    /<meta name="twitter:image:alt" content="[^"]*" \/>/,
    `<meta name="twitter:image:alt" content="Live ${pad2(Number(spec.number) || 0)}: ${esc(title)}" />`
  );
  prefix = prefix.replace(
    /"name": "[^"]*",\n  "description": "[^"]*",\n  "timeRequired": "PT[^"]*"/,
    `"name": "${esc(title)}",\n  "description": "${esc(description)}",\n  "timeRequired": "PT${totalMinutes(spec)}M"`
  );
  prefix = prefix.replace(
    /(<span id="slideCounter">)[^<]*(<\/span>)/,
    `$1${pad2(1)} / ${pad2(spec.slides.length)}$2`
  );

  return `${prefix}${slidesHtml}${shell.suffix}`;
}

export function buildGuion(spec) {
  const rows = spec.slides
    .map((slide, i) => {
      const key = slide.key.length === 1 ? slide.key.toUpperCase() : slide.key;
      return `| ${pad2(i + 1)} | \`${key}\` | ${slide.title} | ${slide.type} | ${slide.duration}s | ${slide.objective} |`;
    })
    .join('\n');

  const detail = spec.slides
    .map((slide, i) => {
      const key = slide.key.length === 1 ? slide.key.toUpperCase() : slide.key;
      const source = slide.source
        ? `- **Fuente en pantalla:** ${slide.source}`
        : '- **Fuente en pantalla:** no aplica.';
      return `### Lámina ${pad2(i + 1)} — ${slide.title}

- **Tecla:** \`${key}\`
- **Tipo:** ${slide.type}
- **Duración:** ${slide.duration}s
- **Objetivo:** ${slide.objective}
${source}
`;
    })
    .join('\n');

  const order = spec.slides.map((slide) => slide.title).join(' → ');
  const audience = spec.meta.audience || 'Completo novato, español dominicano, tuteo.';

  return `# Guion por lámina — ${spec.number ? `${spec.number} ` : ''}${spec.shortTitle || spec.title}

Generado desde \`deck.json\`. No editar a mano: se reescribe en cada build.

- **Duración total:** ${totalMinutes(spec)} minutos.
- **Láminas:** ${spec.slides.length}.
- **Público:** ${audience}
- **Orden:** ${order}

## Tabla

| # | Tecla | data-title | Tipo | Duración | Objetivo |
|---|---|---|---|---|---|
${rows}

## Detalle

${detail}`;
}
