// Data access layer. Reads from Cloudflare D1 when the `DB` binding is present
// and populated; otherwise falls back to the seed content so the public site
// always renders (before the database is wired up, or if a query fails).

import * as seed from '../data/seed.js';
import { getEnv } from './cf.js';

function d1() {
  const env = getEnv();
  return env && env.DB ? env.DB : null;
}

async function safeAll(sql, fallback) {
  const db = d1();
  if (!db) return fallback;
  try {
    const { results } = await db.prepare(sql).all();
    return results && results.length ? results : fallback;
  } catch (err) {
    console.error('D1 query failed, using seed fallback:', err?.message || err);
    return fallback;
  }
}

export function getCompanies() {
  return safeAll('SELECT * FROM companies ORDER BY sort ASC, id ASC', seed.companies);
}

export function getTopics() {
  return safeAll('SELECT * FROM topics ORDER BY sort ASC, id ASC', seed.topics);
}

export function getCertificates() {
  return safeAll('SELECT * FROM certificates ORDER BY sort ASC, id ASC', seed.certificates);
}

export function getAdmins() {
  return safeAll('SELECT * FROM admins ORDER BY sort ASC, id ASC', seed.admins);
}

export function getRegistrations(limit = 200) {
  return safeAll(`SELECT * FROM registrations ORDER BY created_at DESC, id DESC LIMIT ${Number(limit) || 200}`, []);
}

// ---- Admin write operations (require a real DB binding) --------------------

const TABLES = {
  companies: ['name', 'name_ar', 'category', 'logo_url', 'url', 'sort'],
  topics: ['title', 'title_ar', 'category', 'description', 'description_ar', 'sort'],
  certificates: ['title', 'title_ar', 'issuer', 'year', 'image_url', 'url', 'sort'],
  admins: ['name', 'email', 'notify_on_registration', 'sort'],
  registrations: ['name', 'email', 'phone', 'topic', 'message', 'lang'],
};

export function isValidTable(table) {
  return Object.prototype.hasOwnProperty.call(TABLES, table);
}

export function hasDatabase() {
  return d1() !== null;
}

export async function createRow(table, data) {
  const db = d1();
  if (!db || !isValidTable(table)) throw new Error('Database not available');
  const cols = TABLES[table].filter((c) => data[c] !== undefined && data[c] !== '');
  if (!cols.length) throw new Error('No data provided');
  const placeholders = cols.map(() => '?').join(', ');
  const sql = `INSERT INTO ${table} (${cols.join(', ')}) VALUES (${placeholders})`;
  await db.prepare(sql).bind(...cols.map((c) => data[c])).run();
}

export async function updateRow(table, id, data) {
  const db = d1();
  if (!db || !isValidTable(table)) throw new Error('Database not available');
  const cols = TABLES[table].filter((c) => data[c] !== undefined);
  if (!cols.length) throw new Error('No data provided');
  const setClause = cols.map((c) => `${c} = ?`).join(', ');
  const sql = `UPDATE ${table} SET ${setClause} WHERE id = ?`;
  await db.prepare(sql).bind(...cols.map((c) => data[c]), id).run();
}

export async function deleteRow(table, id) {
  const db = d1();
  if (!db || !isValidTable(table)) throw new Error('Database not available');
  await db.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
}

export async function getAllForAdmin() {
  const [companies, topics, certificates] = await Promise.all([
    getCompanies(), getTopics(), getCertificates(),
  ]);
  return { hasDb: hasDatabase(), companies, topics, certificates };
}
