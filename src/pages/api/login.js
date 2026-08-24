import { checkPassword, createToken, cookieName, sessionCookieOptions, adminPasswordSet } from '../../lib/auth.js';

export const prerender = false;

export async function POST(context) {
  const form = await context.request.formData();
  const password = form.get('password');

  if (!adminPasswordSet()) {
    return context.redirect('/admin/login?error=noconfig', 302);
  }
  if (!checkPassword(password)) {
    return context.redirect('/admin/login?error=1', 302);
  }
  const token = await createToken();
  context.cookies.set(cookieName(), token, sessionCookieOptions());
  return context.redirect('/admin', 302);
}
