import { cookieName } from '../../lib/auth.js';

export const prerender = false;

export async function POST(context) {
  context.cookies.delete(cookieName(), { path: '/' });
  return context.redirect('/admin/login', 302);
}
