// Bilingual UI dictionary + tiny helpers. English is the default (no prefix);
// Arabic lives under /ar and renders right-to-left.

export const languages = { en: 'English', ar: 'العربية' };
export const defaultLang = 'en';
export const rtlLangs = new Set(['ar']);

export const ui = {
  en: {
    'nav.about': 'About',
    'nav.expertise': 'Expertise',
    'nav.topics': 'Topics',
    'nav.clients': 'Clients',
    'nav.certificates': 'Certificates',
    'nav.contact': 'Contact',
    'nav.book': 'Book Yasser',

    'hero.eyebrow': 'International Trainer · Growth Consultant',
    'hero.cta.primary': 'Book a training',
    'hero.cta.secondary': 'View expertise',
    'hero.trusted': 'Trusted by teams at',

    'about.title': 'About Yasser',
    'about.kicker': 'Profile',

    'expertise.title': 'Three areas of expertise',
    'expertise.kicker': 'What I train',
    'expertise.subtitle': 'Deep, hands-on programs across marketing, AI and management — tailored to your team and delivered in English or Arabic.',

    'topics.title': 'Topics delivered',
    'topics.kicker': 'Programs',
    'topics.subtitle': 'A selection of workshops and courses. Every program is customised to your objectives.',
    'topics.filter.all': 'All',
    'topics.filter.marketing': 'Marketing',
    'topics.filter.ai': 'AI',
    'topics.filter.management': 'Management',

    'clients.title': 'Companies & institutions',
    'clients.kicker': 'Track record',
    'clients.subtitle': 'A selection of the organisations whose teams I have trained and advised.',
    'clients.clients': 'Corporate clients',
    'clients.institutions': 'Academic & institutional',

    'certs.title': 'Certifications & credentials',
    'certs.kicker': 'Credentials',
    'certs.subtitle': 'Recognised qualifications behind the training.',

    'contact.title': 'Let’s work together',
    'contact.kicker': 'Contact',
    'contact.subtitle': 'Planning a workshop, keynote or team program? Send a message and I’ll reply personally.',
    'contact.email': 'Email',
    'contact.cta': 'Send an email',

    'footer.rights': 'All rights reserved.',
    'footer.built': 'Marketing · Artificial Intelligence · Management',

    'admin.title': 'Admin',
  },
  ar: {
    'nav.about': 'نبذة',
    'nav.expertise': 'الخبرات',
    'nav.topics': 'الموضوعات',
    'nav.clients': 'العملاء',
    'nav.certificates': 'الشهادات',
    'nav.contact': 'تواصل',
    'nav.book': 'احجز ياسر',

    'hero.eyebrow': 'مدرب دولي · مستشار نمو',
    'hero.cta.primary': 'احجز تدريبًا',
    'hero.cta.secondary': 'استعرض الخبرات',
    'hero.trusted': 'موثوق من فرق في',

    'about.title': 'عن ياسر',
    'about.kicker': 'نبذة',

    'expertise.title': 'ثلاثة مجالات خبرة',
    'expertise.kicker': 'ما أُدرّبه',
    'expertise.subtitle': 'برامج عملية معمّقة في التسويق والذكاء الاصطناعي والإدارة — مصممة لفريقك وتُقدَّم بالعربية أو الإنجليزية.',

    'topics.title': 'موضوعات قدّمتها',
    'topics.kicker': 'البرامج',
    'topics.subtitle': 'مجموعة مختارة من الورش والدورات. كل برنامج مصمّم حسب أهدافك.',
    'topics.filter.all': 'الكل',
    'topics.filter.marketing': 'التسويق',
    'topics.filter.ai': 'الذكاء الاصطناعي',
    'topics.filter.management': 'الإدارة',

    'clients.title': 'الشركات والمؤسسات',
    'clients.kicker': 'سجل الإنجازات',
    'clients.subtitle': 'مجموعة مختارة من المؤسسات التي دربت واستشرت فرقها.',
    'clients.clients': 'عملاء الشركات',
    'clients.institutions': 'أكاديمي ومؤسسي',

    'certs.title': 'الشهادات والاعتمادات',
    'certs.kicker': 'الاعتمادات',
    'certs.subtitle': 'مؤهلات معتمدة وراء التدريب.',

    'contact.title': 'لنعمل معًا',
    'contact.kicker': 'تواصل',
    'contact.subtitle': 'تخطط لورشة أو محاضرة أو برنامج لفريقك؟ أرسل رسالة وسأرد شخصيًا.',
    'contact.email': 'البريد الإلكتروني',
    'contact.cta': 'أرسل بريدًا',

    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.built': 'التسويق · الذكاء الاصطناعي · الإدارة',

    'admin.title': 'لوحة التحكم',
  },
};

export function useTranslations(lang) {
  const l = ui[lang] ? lang : defaultLang;
  return (key) => ui[l][key] ?? ui[defaultLang][key] ?? key;
}

export function getLangFromUrl(url) {
  const [, seg] = url.pathname.split('/');
  return ui[seg] ? seg : defaultLang;
}

// Prefix a path for the given language ('' for default/en).
export function localizePath(path, lang) {
  const clean = '/' + path.replace(/^\/+/, '');
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return `/${lang}${clean === '/' ? '' : clean}`;
}
