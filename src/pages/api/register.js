import { createRow, hasDatabase } from '../../lib/db.js';
import { sendRegistrationEmails, registrationRecipients } from '../../lib/email.js';
import { localizePath } from '../../i18n/ui.js';

export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(context) {
  const form = await context.request.formData();
  const lang = form.get('_lang') === 'ar' ? 'ar' : 'en';
  const back = (status) => context.redirect(`${localizePath('/revision', lang)}?status=${status}`, 302);

  // Honeypot: bots fill hidden "company" field. Pretend success.
  if (form.get('company')) return back('ok');

  const reg = {
    name: (form.get('name') || '').toString().trim(),
    email: (form.get('email') || '').toString().trim(),
    phone: (form.get('phone') || '').toString().trim(),
    topic: (form.get('topic') || '').toString().trim(),
    message: (form.get('message') || '').toString().trim(),
    lang,
  };

  if (!reg.name || !EMAIL_RE.test(reg.email)) return back('invalid');

  // Persist (best-effort — still notify even if the DB isn't connected).
  if (hasDatabase()) {
    try {
      await createRow('registrations', reg);
    } catch (err) {
      console.error('Failed to store registration:', err?.message || err);
    }
  }

  // Notify super admin + opted-in admins.
  try {
    const recipients = await registrationRecipients();
    await sendRegistrationEmails(reg, recipients);
  } catch (err) {
    console.error('Notification failed:', err?.message || err);
  }

  return back('ok');
}
