/**
 * Utilidades compartidas por el pipeline de decks de vibloner.
 * Solo Node estándar. Sin dependencias.
 */

import { existsSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const libDir = dirname(fileURLToPath(import.meta.url));
export const scriptsDir = resolve(libDir, '..');
export const skillDir = resolve(scriptsDir, '..');
export const projectRoot = resolve(skillDir, '../../..');

export const DECKS_DIR = resolve(projectRoot, 'decks');
export const ASSETS_DIR = resolve(projectRoot, 'assets');

/** Escapa texto para contenido HTML. */
export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

/** Escapa texto para un atributo entre comillas dobles. */
export function attr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Texto plano para guion.md, consola y metadatos. */
export function plain(value) {
  if (value == null) return '';
  if (Array.isArray(value)) return value.map(plain).join(' / ');
  if (typeof value === 'object') return value.text ?? value.label ?? '';
  return String(value);
}

export function pad2(value) {
  return String(value).padStart(2, '0');
}

export function ensureDir(dir) {
  mkdirSync(dir, { recursive: true });
}

export function readJson(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}

export function writeFile(file, content) {
  ensureDir(dirname(file));
  writeFileSync(file, content, 'utf8');
}

export function rel(file) {
  return relative(projectRoot, file);
}

/** Devuelve el archivo como data URI para decks que funcionan con file://. */
export function assetDataUri(file) {
  if (!existsSync(file) || !statSync(file).isFile()) {
    throw new Error(`No existe el recurso ${rel(file)}`);
  }
  const ext = file.split('.').pop().toLowerCase();
  const mime = {
    svg: 'image/svg+xml',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
  }[ext];
  if (!mime) throw new Error(`Extensión no soportada: ${file}`);
  return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

export function slugify(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
