// Minimal session auth for the single-admin dashboard.
// A signed, httpOnly cookie holds an expiry timestamp; the signature is an
// HMAC-SHA256 over that payload using SESSION_SECRET (falls back to the
// admin password). Adequate for a personal site's one editor.

import { getEnv } from './cf.js';

const COOKIE = 'yg_session';
const TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days
const enc = new TextEncoder();

function b64url(bytes) {
  let s = '';
  const arr = new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) s += String.fromCharCode(arr[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function secret() {
  const env = getEnv();
  return env?.SESSION_SECRET || env?.ADMIN_PASSWORD || 'change-me-please';
}

async function sign(payload) {
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return b64url(sig);
}

export function adminPasswordSet() {
  return Boolean(getEnv()?.ADMIN_PASSWORD);
}

export function checkPassword(password) {
  const expected = getEnv()?.ADMIN_PASSWORD;
  if (!expected) return false;
  if (typeof password !== 'string' || password.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ password.charCodeAt(i);
  return diff === 0;
}

export async function createToken() {
  const payload = String(Date.now() + TTL_MS);
  const sig = await sign(payload);
  return `${payload}.${sig}`;
}

export async function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payload, sig] = token.split('.');
  const expected = await sign(payload);
  if (sig !== expected) return false;
  const exp = Number(payload);
  return Number.isFinite(exp) && exp > Date.now();
}

export function cookieName() {
  return COOKIE;
}

export function sessionCookieOptions() {
  return { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: TTL_MS / 1000 };
}

export async function isAuthed(context) {
  const token = context.cookies.get(COOKIE)?.value;
  return verifyToken(token);
}
