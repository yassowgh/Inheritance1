import { createRow, updateRow, deleteRow, isValidTable, hasDatabase } from '../../lib/db.js';

export const prerender = false;

// Handles create / update / delete for companies, topics and certificates.
// Driven by an HTML form post (hidden _action, _table, id + column fields).
export async function POST(context) {
  const form = await context.request.formData();
  const action = form.get('_action');
  const table = form.get('_table');
  const id = form.get('id');

  if (!isValidTable(table)) {
    return context.redirect('/admin?msg=badtable', 302);
  }
  if (!hasDatabase()) {
    return context.redirect('/admin?msg=nodb', 302);
  }

  const data = {};
  for (const [key, value] of form.entries()) {
    if (key.startsWith('_') || key === 'id') continue;
    data[key] = typeof value === 'string' ? value.trim() : value;
  }
  if (data.sort !== undefined && data.sort !== '') data.sort = Number(data.sort) || 0;
  if (data.notify_on_registration !== undefined) data.notify_on_registration = Number(data.notify_on_registration) === 1 ? 1 : 0;

  try {
    if (action === 'create') await createRow(table, data);
    else if (action === 'update') await updateRow(table, id, data);
    else if (action === 'delete') await deleteRow(table, id);
    else return context.redirect('/admin?msg=badaction', 302);
  } catch (err) {
    console.error('mutate failed:', err?.message || err);
    return context.redirect('/admin?msg=error', 302);
  }
  return context.redirect(`/admin?msg=ok#${table}`, 302);
}
