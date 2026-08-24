# Yasser Ghallab — website

Modern, fast, SEO-optimised personal site for **Yasser Ghallab**, international
trainer and growth consultant (Marketing · Artificial Intelligence · Management),
with a password-protected admin dashboard for managing companies, topics and
certificates.

- **Framework:** [Astro](https://astro.build) (server output, near-zero JS)
- **Hosting:** Cloudflare Pages (free)
- **Backend/API:** Cloudflare Pages Functions (built into Astro)
- **Database:** Cloudflare D1 (free SQLite)
- **Languages:** English (default) + Arabic (RTL), with hreflang + sitemap
- **SEO:** per-page meta, Open Graph, Twitter cards, JSON-LD `Person` schema,
  canonical URLs, sitemap, robots.txt

The public site renders **server-side**, so all content (including the
database-backed companies/topics/certificates) is in the HTML for search engines.
If the database is not yet connected, the site automatically falls back to the
seed content in `src/data/seed.js`, so it always works.

---

## Local development

```bash
npm install
cp .env.example .dev.vars      # set ADMIN_PASSWORD + SESSION_SECRET
npm run dev                    # http://localhost:4321
```

Optional — use a real local database instead of seed fallback:

```bash
npx wrangler d1 execute yasserghallab --local --file=./schema.sql
```

Admin dashboard: <http://localhost:4321/admin>

---

## Deploy to Cloudflare Pages (free)

### 1. Create the Pages project
1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pick this repo.
3. Build settings (auto-detected for Astro):
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. You’ll get `https://<project>.pages.dev`.

### 2. Create the D1 database
```bash
npx wrangler d1 create yasserghallab
```
Copy the printed `database_id` into `wrangler.toml`, then load the schema +
seed data:
```bash
npx wrangler d1 execute yasserghallab --remote --file=./schema.sql
```

### 3. Bind D1 to the Pages project
Pages project → **Settings → Functions → D1 database bindings** →
**Add binding**:
- **Variable name:** `DB`
- **D1 database:** `yasserghallab`

### 4. Set environment variables
Pages project → **Settings → Environment variables** (Production):
- `ADMIN_PASSWORD` — your admin password
- `SESSION_SECRET` — any long random string

Redeploy (Deployments → Retry deployment) so the bindings/vars take effect.

### 5. (Optional) SITE_URL
Once the custom domain is attached, set `SITE_URL=https://yasserghallab.com`
as an environment variable so canonical URLs, sitemap and OG tags use it.
Also update the `Sitemap:` line in `public/robots.txt`.

---

## Using the admin dashboard

Go to `/admin`, sign in with `ADMIN_PASSWORD`, and manage:
- **Companies** — corporate clients & academic/institutional (with optional logo URL)
- **Topics** — programs, tagged Marketing / AI / Management
- **Certificates** — credentials (with optional image + verify URL)

Every item supports English + Arabic fields and a sort order. Changes appear on
the live site immediately.

---

## Swapping the placeholder images

Replace these files in `public/` with real assets (keep the same names, or
update the references):

| Placeholder | Where it shows | Replace with |
|---|---|---|
| `public/images/portrait.svg` | Hero portrait | Professional headshot (portrait, ~480×600) |
| `public/images/portrait-2.svg` | About section | A training/session photo (~400×500) |
| `public/og-image.svg` | Social share preview | A 1200×630 **PNG/JPG** (`og-image.png`, then update `src/components/SEO.astro`) |

Certificate images can be added per-item in the admin dashboard (Image URL) —
upload the scans to Cloudflare (Images/R2) or `public/` and paste the URL.

---

## Editing the profile text

The name, title, tagline, bio, stats and social links live in
`src/data/seed.js` (`profile`). The three expertise pillars are in the same file
(`pillars`). UI labels/translations are in `src/i18n/ui.js`.

---

## Custom domain

Pages project → **Custom domains** → add `yasserghallab.com` (and `www`), then
point the domain’s nameservers/CNAME to Cloudflare as instructed. Keeping the
existing domain preserves its SEO authority.
