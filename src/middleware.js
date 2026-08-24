import { isAuthed } from './lib/auth.js';

// Protect the admin dashboard and the mutate API. Everything else is public.
const PROTECTED = [/^\/admin(\/|$)/, /^\/api\/mutate/];
const PUBLIC = [/^\/admin\/login/, /^\/api\/login/];

export async function onRequest(context, next) {
  const { pathname } = context.url;
  const needsAuth = PROTECTED.some((r) => r.test(pathname)) && !PUBLIC.some((r) => r.test(pathname));

  if (needsAuth) {
    const ok = await isAuthed(context);
    if (!ok) {
      if (pathname.startsWith('/api/')) {
        return new Response('Unauthorized', { status: 401 });
      }
      return context.redirect('/admin/login', 302);
    }
  }
  return next();
}
