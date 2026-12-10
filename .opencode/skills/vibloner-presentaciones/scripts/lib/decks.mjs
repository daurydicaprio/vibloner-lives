/**
 * Resolución de decks por número, slug o ruta.
 * El número es el prefijo de la carpeta: 001-vps-wordpress.
 */

import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { DECKS_DIR, readJson, rel } from './util.mjs';

function safeSpec(dir) {
  const file = join(dir, 'deck.json');
  if (!existsSync(file)) return null;
  try {
    return readJson(file);
  } catch {
    return null;
  }
}

function deckRecord(dir) {
  const spec = safeSpec(dir);
  if (!spec) return null;
  const folder = basename(dir);
  const number = String(spec.number || folder.split('-')[0] || '').padStart(3, '0');
  const slug = String(spec.slug || folder);
  return {
    dir,
    folder,
    number,
    slug,
    title: spec.shortTitle || spec.title || slug,
    status: spec.meta?.status || 'draft',
    version: spec.meta?.version || '',
    updated: spec.meta?.updated || '',
    specFile: join(dir, 'deck.json'),
    shellFile: join(dir, 'shell.html'),
    htmlFile: join(dir, spec.html || 'index.html'),
    spec,
  };
}

export function listDecks() {
  if (!existsSync(DECKS_DIR)) return [];
  return readdirSync(DECKS_DIR)
    .map((name) => join(DECKS_DIR, name))
    .filter((dir) => statSync(dir).isDirectory())
    .map(deckRecord)
    .filter(Boolean)
    .sort((a, b) => a.number.localeCompare(b.number));
}

export function resolveDeck(target = '') {
  const raw = String(target || '').trim();

  if (raw) {
    const direct = resolve(process.cwd(), raw);
    const asDir = raw.endsWith('.json') ? resolve(direct, '..') : direct;
    if (existsSync(asDir) && statSync(asDir).isDirectory()) {
      const record = deckRecord(asDir);
      if (record) return record;
    }
    if (raw.endsWith('.json') && existsSync(direct)) {
      const record = deckRecord(resolve(direct, '..'));
      if (record) return record;
    }
  }

  const decks = listDecks();
  if (decks.length === 0) throw new Error(`No hay decks en ${rel(DECKS_DIR)}.`);

  if (!raw) {
    if (decks.length === 1) return decks[0];
    throw new Error(`Falta el deck. Usa número o slug: ${decks.map((d) => d.number).join(', ')}.`);
  }

  const needle = raw.toLowerCase();
  const byExact = decks.find(
    (d) => d.slug.toLowerCase() === needle || d.folder.toLowerCase() === needle
  );
  if (byExact) return byExact;

  const normalized = needle.replace(/^0+/, '');
  const byNumber = decks.find((d) => d.number.replace(/^0+/, '') === normalized);
  if (byNumber) return byNumber;

  const byPrefix = decks.find(
    (d) => d.slug.toLowerCase().startsWith(needle) || d.folder.toLowerCase().startsWith(needle)
  );
  if (byPrefix) return byPrefix;

  throw new Error(
    `No encontré el deck "${raw}". Disponibles: ${decks.map((d) => `${d.number} (${d.slug})`).join(', ')}.`
  );
}
