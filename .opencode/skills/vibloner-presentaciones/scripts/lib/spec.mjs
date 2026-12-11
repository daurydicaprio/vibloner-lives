/**
 * Normalización y validación de deck.json para vibloner.
 * Solo Node estándar.
 */

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const SLIDE_TYPES = [
  'cover',
  'fit',
  'watch',
  'branches',
  'route',
  'domain',
  'hosting',
  'dns',
  'cloudflare',
  'vps',
  'shared',
  'providers',
  'ram',
  'requirements',
  'ssh',
  'sshuser',
  'terminal',
  'firewall',
  'cloudpanel',
  'wordpress',
  'wpfree',
  'mail',
  'maintenance',
  'costs',
  'closing',
  'statement',
  'cards',
  'renewals',
  'math',
  'tiers',
  'spotlight',
  'coverage',
  'mailgate',
  'ladder',
  'troubleshoot',
  'verdict',
  'tradeoff',
  'split',
  'power',
];

export const STATUSES = ['draft', 'review', 'ready', 'published', 'archived'];

export function loadSpec(file) {
  const abs = resolve(file);
  let raw;
  try {
    raw = JSON.parse(readFileSync(abs, 'utf8'));
  } catch (err) {
    throw new Error(`No se pudo leer ${abs}: ${err.message}`);
  }
  return { spec: normalizeSpec(raw, abs), file: abs };
}

export function normalizeSpec(raw, file = null) {
  const slides = Array.isArray(raw.slides) ? raw.slides : [];
  return {
    ...raw,
    slug: String(raw.slug || ''),
    number: String(raw.number || ''),
    title: String(raw.title || raw.shortTitle || ''),
    shortTitle: String(raw.shortTitle || raw.title || ''),
    subtitle: String(raw.subtitle || ''),
    lang: String(raw.lang || 'es-DO'),
    theme: raw.theme === 'light' ? 'light' : 'dark',
    html: String(raw.html || 'index.html'),
    meta: raw.meta || {},
    slides: slides.map((slide, index) => normalizeSlide(slide, index)),
    file,
  };
}

function normalizeSlide(slide, index) {
  const source = slide.source == null
    ? ''
    : Array.isArray(slide.source)
      ? slide.source.filter(Boolean).join(' ')
      : String(slide.source);
  return {
    ...slide,
    index: index + 1,
    key: String(slide.key ?? ''),
    title: String(slide.title ?? ''),
    type: String(slide.type ?? ''),
    duration: Number(slide.duration) || 0,
    objective: String(slide.objective ?? ''),
    source,
    copy: slide.copy && typeof slide.copy === 'object' ? slide.copy : {},
  };
}

export function totalSeconds(spec, includeOptional = false) {
  return spec.slides.reduce((sum, slide) => {
    if (slide.optional && !includeOptional) return sum;
    return sum + (Number(slide.duration) || 0);
  }, 0);
}

export function practiceSeconds(spec) {
  return spec.slides.reduce(
    (sum, slide) => sum + (slide.optional ? (Number(slide.duration) || 0) : 0),
    0
  );
}

export function totalMinutes(spec) {
  return Math.max(1, Math.round(totalSeconds(spec) / 60));
}

export function practiceMinutes(spec) {
  const seconds = practiceSeconds(spec);
  return seconds ? Math.max(1, Math.round(seconds / 60)) : 0;
}

export function formatClock(seconds) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function validateSpec(spec) {
  const errors = [];
  const warnings = [];
  const info = [];

  if (!spec.slug) errors.push('Falta slug.');
  if (!spec.title) errors.push('Falta title.');
  if (!spec.shortTitle) warnings.push('Falta shortTitle: el índice usará title.');
  if (!spec.meta?.description) warnings.push('Falta meta.description.');
  if (!spec.meta?.version) warnings.push('Falta meta.version.');
  if (!spec.meta?.updated) warnings.push('Falta meta.updated.');
  if (spec.meta?.status && !STATUSES.includes(spec.meta.status)) {
    errors.push(`Estado desconocido: ${spec.meta.status}. Usa ${STATUSES.join(', ')}.`);
  }
  if (!Array.isArray(spec.slides) || spec.slides.length === 0) {
    errors.push('No hay láminas.');
    return { errors, warnings, info };
  }

  const keys = new Map();
  spec.slides.forEach((slide, i) => {
    const where = `Lámina ${String(i + 1).padStart(2, '0')}`;
    if (!slide.key) errors.push(`${where}: falta key.`);
    else if (keys.has(slide.key)) {
      errors.push(`${where}: key duplicada (${slide.key}), ya usada en la lámina ${keys.get(slide.key)}.`);
    } else keys.set(slide.key, i + 1);
    if (!slide.title) errors.push(`${where}: falta title.`);
    if (!slide.type) errors.push(`${where}: falta type.`);
    else if (!SLIDE_TYPES.includes(slide.type)) {
      errors.push(`${where}: tipo desconocido "${slide.type}".`);
    }
    if (!slide.copy || typeof slide.copy !== 'object' || Object.keys(slide.copy).length === 0) {
      errors.push(`${where}: falta copy.`);
    }
    if (!Number.isFinite(slide.duration) || slide.duration <= 0) {
      errors.push(`${where}: duración inválida.`);
    }
    if (!slide.objective) warnings.push(`${where}: falta objective.`);
    if (slide.source && slide.source.length > 190) {
      warnings.push(`${where}: la fuente en pantalla pasa de 190 caracteres.`);
    }
  });

  const total = totalMinutes(spec);
  if (total < 15 || total > 30) {
    warnings.push(`Duración total ${total} min fuera del rango esperado (15–30).`);
  }

  const practice = practiceSeconds(spec);
  info.push(
    `${spec.slides.length} láminas · ${total} min${
      practice ? ` + ${formatClock(practice)} de práctica opcional` : ''
    } · tema ${spec.theme}`
  );
  return { errors, warnings, info };
}
