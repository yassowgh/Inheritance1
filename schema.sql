-- D1 schema for yasserghallab.com
-- Apply locally:  npx wrangler d1 execute yasserghallab --local --file=./schema.sql
-- Apply remote:   npx wrangler d1 execute yasserghallab --remote --file=./schema.sql

CREATE TABLE IF NOT EXISTS companies (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  name_ar    TEXT,
  category   TEXT DEFAULT 'client',   -- client | institution | partner
  logo_url   TEXT,
  url        TEXT,
  sort       INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS topics (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  title_ar    TEXT,
  category    TEXT DEFAULT 'marketing', -- marketing | ai | management | other
  description TEXT,
  description_ar TEXT,
  sort        INTEGER DEFAULT 0,
  created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS certificates (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  title      TEXT NOT NULL,
  title_ar   TEXT,
  issuer     TEXT,
  year       TEXT,
  image_url  TEXT,
  url        TEXT,
  sort       INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------------
-- Seed data. Safe to re-run: only inserts when the table is empty.
-- ---------------------------------------------------------------------------

INSERT INTO companies (name, name_ar, category, sort)
SELECT * FROM (VALUES
  ('Vodafone', 'فودافون', 'client', 10),
  ('Banque du Caire', 'بنك القاهرة', 'client', 20),
  ('Emirates Auction', 'مزاد الإمارات', 'client', 30),
  ('Delivery Hero', 'دليفري هيرو', 'client', 40),
  ('United Nations', 'الأمم المتحدة', 'institution', 50),
  ('EBRD', 'البنك الأوروبي لإعادة الإعمار', 'institution', 60),
  ('American University in Cairo', 'الجامعة الأمريكية بالقاهرة', 'institution', 70),
  ('Swiss School of Management', 'المدرسة السويسرية للإدارة', 'institution', 80),
  ('Al Jazeera Media Institute', 'معهد الجزيرة للإعلام', 'institution', 90),
  ('ESLSCA Business School', 'كلية إسلسكا لإدارة الأعمال', 'institution', 100),
  ('Cairo University', 'جامعة القاهرة', 'institution', 110),
  ('German University in Cairo', 'الجامعة الألمانية بالقاهرة', 'institution', 120)
) WHERE NOT EXISTS (SELECT 1 FROM companies);

INSERT INTO topics (title, title_ar, category, description, sort)
SELECT * FROM (VALUES
  ('Digital Marketing Strategy', 'استراتيجية التسويق الرقمي', 'marketing', 'Building full-funnel digital strategies that connect brand, demand generation and revenue.', 10),
  ('Social Media Marketing', 'التسويق عبر وسائل التواصل', 'marketing', 'Content, community and paid social across Meta, TikTok, LinkedIn and X.', 20),
  ('E-Commerce & Growth', 'التجارة الإلكترونية والنمو', 'marketing', 'Conversion, retention and growth loops for online sales — a 300% YoY track record.', 30),
  ('Marketing Analytics', 'تحليلات التسويق', 'marketing', 'From data to decisions: attribution, dashboards and measurable ROI.', 40),
  ('AI for Business', 'الذكاء الاصطناعي للأعمال', 'ai', 'Practical adoption of AI to automate, personalise and scale operations.', 50),
  ('AI in Marketing', 'الذكاء الاصطناعي في التسويق', 'ai', 'Using generative AI for content, campaigns, insights and customer experience.', 60),
  ('Prompt Engineering', 'هندسة الأوامر', 'ai', 'Getting reliable, high-quality output from large language models.', 70),
  ('Digital Transformation', 'التحول الرقمي', 'management', 'Leading organisations through change, culture and new operating models.', 80),
  ('Leadership & Management', 'القيادة والإدارة', 'management', 'Developing leaders, high-performing teams and a results culture.', 90),
  ('Organizational Behavior', 'السلوك التنظيمي', 'management', 'People, motivation and corporate values that drive performance.', 100),
  ('Coaching & Human Development', 'التدريب والتنمية البشرية', 'management', 'Certified professional coaching for individuals and teams.', 110),
  ('Personal Branding', 'العلامة الشخصية', 'marketing', 'Positioning professionals and executives as credible authorities.', 120)
) WHERE NOT EXISTS (SELECT 1 FROM topics);

INSERT INTO certificates (title, title_ar, issuer, year, sort)
SELECT * FROM (VALUES
  ('MBA — Global Business', 'ماجستير إدارة الأعمال', 'ESLSCA Business School', '2012', 10),
  ('Google Certified Partner', 'شريك معتمد من جوجل', 'Google', '', 20),
  ('Certified Professional Coach', 'مدرب محترف معتمد', 'ICF-aligned', '', 30),
  ('Thomas Certified Assessor', 'مُقيّم معتمد من توماس', 'Thomas International', '', 40),
  ('UN Marketing Consultant', 'مستشار تسويق للأمم المتحدة', 'United Nations', '', 50),
  ('EBRD Marketing Consultant', 'مستشار تسويق للبنك الأوروبي', 'EBRD', '', 60),
  ('Pre-Masters in IT', 'ما قبل الماجستير في تكنولوجيا المعلومات', 'Information Technology Institute (ITI)', '', 70),
  ('B.Sc. Engineering', 'بكالوريوس الهندسة', 'Cairo University', '', 80)
) WHERE NOT EXISTS (SELECT 1 FROM certificates);

-- ---------------------------------------------------------------------------
-- Admins: super admin manages this list. `notify_on_registration` is the
-- assignable permission — when 1, that admin receives an email whenever
-- someone registers on /revision. The super admin always receives it.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admins (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  name                   TEXT NOT NULL,
  email                  TEXT NOT NULL,
  notify_on_registration INTEGER DEFAULT 1,
  sort                   INTEGER DEFAULT 0,
  created_at             TEXT DEFAULT (datetime('now'))
);

-- Training/revision session bookings submitted from /revision.
CREATE TABLE IF NOT EXISTS registrations (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  topic      TEXT,
  message    TEXT,
  lang       TEXT DEFAULT 'en',
  created_at TEXT DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations (created_at DESC);
