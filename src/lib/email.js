// Transactional email via Resend (https://resend.com). Free tier is generous.
// Requires env vars set in Cloudflare Pages:
//   RESEND_API_KEY   - your Resend API key
//   FROM_EMAIL       - verified sender, e.g. "Yasser Ghallab <no-reply@yasserghallab.com>"
//   SUPER_ADMIN_EMAIL- (optional) always notified; falls back to profile.email
import { getEnv } from './cf.js';
import { getAdmins } from './db.js';
import { profile } from '../data/seed.js';

function esc(s) {
  return String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Build the recipient list: super admin + every admin with the notify toggle on.
export async function registrationRecipients() {
  const env = getEnv();
  const superEmail = env.SUPER_ADMIN_EMAIL || profile.email;
  const admins = await getAdmins();
  const emails = admins
    .filter((a) => Number(a.notify_on_registration) === 1 && a.email)
    .map((a) => a.email);
  return [...new Set([superEmail, ...emails].filter(Boolean))];
}

export async function sendRegistrationEmails(reg, recipients) {
  const env = getEnv();
  const key = env.RESEND_API_KEY;
  const from = env.FROM_EMAIL || 'Yasser Ghallab <onboarding@resend.dev>';
  if (!key) return { sent: false, reason: 'no-api-key' };
  if (!recipients || !recipients.length) return { sent: false, reason: 'no-recipients' };

  const rows = [
    ['Name', reg.name],
    ['Email', reg.email],
    ['Phone', reg.phone],
    ['Topic / area', reg.topic],
    ['Message', reg.message],
  ].filter(([, v]) => v);

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">
      <h2 style="color:#4f46e5">New training / revision registration</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows.map(([k, v]) => `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#666;width:130px">${esc(k)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(v)}</td>
        </tr>`).join('')}
      </table>
      <p style="color:#999;font-size:12px;margin-top:16px">Sent automatically from yasserghallab.com</p>
    </div>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: reg.email,
        subject: `New registration: ${reg.name}`,
        html,
      }),
    });
    if (!res.ok) {
      console.error('Resend error', res.status, await res.text());
      return { sent: false, reason: `http-${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    console.error('Resend request failed:', err?.message || err);
    return { sent: false, reason: 'exception' };
  }
}
