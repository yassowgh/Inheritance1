// Fallback content used when the D1 database is not yet configured or empty.
// Once you add rows through /admin, the live database takes over automatically.
// This also holds the static profile facts (edit here to update the bio/stats).

export const profile = {
  name: 'Yasser Ghallab',
  nameAr: 'ياسر غلاب',
  // Short role line under the name.
  title: 'International Trainer & Growth Consultant',
  titleAr: 'مدرب دولي ومستشار نمو',
  // One-line positioning statement (used in hero + meta description).
  tagline: 'Expert trainer in Marketing, Artificial Intelligence and Management.',
  taglineAr: 'خبير تدريب في التسويق والذكاء الاصطناعي والإدارة.',
  email: 'yassow@gmail.com',
  location: 'Cairo, Egypt — delivering worldwide',
  locationAr: 'القاهرة، مصر — وأينما كنت',
  socials: {
    linkedin: 'https://www.linkedin.com/in/yasserghallab/',
    facebook: 'https://www.facebook.com/YasserGhallabDigitalMarketing/',
    udemy: 'https://www.udemy.com/user/mohamed-yasser-osama-ghallab/',
  },
  // Headline metrics. Edit freely.
  stats: [
    { value: '45,000+', label: 'Leaders trained', labelAr: 'قائد تم تدريبهم' },
    { value: '50+', label: 'Nationalities', labelAr: 'جنسية مختلفة' },
    { value: '70+', label: 'Companies advised', labelAr: 'شركة تم استشارتها' },
    { value: '20+', label: 'Years experience', labelAr: 'عامًا من الخبرة' },
  ],
  bio: [
    'Yasser Ghallab is an award-winning international trainer, business transformation consultant and certified professional coach who has delivered interactive, results-driven training to more than 45,000 leaders from over 50 nationalities.',
    'A certified marketing consultant for the United Nations and the EBRD, he has built and led digital marketing teams for organisations including Vodafone, Banque du Caire, Emirates Auction and Delivery Hero — launching Egypt’s first online telecom sales portal and driving a 300% year-on-year increase in e-commerce transactions.',
    'He is an MBA holder and an academic tutor at the American University in Cairo, and trains at the Swiss School of Management and the Al Jazeera Media Institute. His work spans three pillars: Marketing and its branches, Artificial Intelligence, and Management.',
  ],
  bioAr: [
    'ياسر غلاب مدرب دولي حائز على جوائز، ومستشار تحول أعمال، ومدرب محترف معتمد، قدّم تدريبات تفاعلية موجهة للنتائج لأكثر من 45,000 قائد من أكثر من 50 جنسية.',
    'مستشار تسويق معتمد لدى الأمم المتحدة والبنك الأوروبي لإعادة الإعمار والتنمية، وقد بنى وقاد فرق التسويق الرقمي لمؤسسات منها فودافون وبنك القاهرة ومزاد الإمارات ودليفري هيرو — وأطلق أول بوابة بيع إلكتروني للاتصالات في مصر وحقق زيادة 300% في معاملات التجارة الإلكترونية سنويًا.',
    'حاصل على ماجستير إدارة الأعمال، ومحاضر في الجامعة الأمريكية بالقاهرة، ويدرّب في المدرسة السويسرية للإدارة ومعهد الجزيرة للإعلام. يمتد عمله عبر ثلاثة محاور: التسويق وفروعه، والذكاء الاصطناعي، والإدارة.',
  ],
};

export const pillars = [
  {
    key: 'marketing',
    icon: 'chart',
    title: 'Marketing',
    titleAr: 'التسويق',
    blurb: 'Digital strategy, social media, e-commerce, growth and analytics — marketing that moves revenue, not just impressions.',
    blurbAr: 'الاستراتيجية الرقمية ووسائل التواصل والتجارة الإلكترونية والنمو والتحليلات — تسويق يحرّك الإيرادات لا مجرد الانطباعات.',
  },
  {
    key: 'ai',
    icon: 'spark',
    title: 'Artificial Intelligence',
    titleAr: 'الذكاء الاصطناعي',
    blurb: 'Practical AI for business and marketing — automation, generative AI and prompt engineering that teams can use tomorrow.',
    blurbAr: 'ذكاء اصطناعي عملي للأعمال والتسويق — الأتمتة والذكاء التوليدي وهندسة الأوامر التي يمكن لفريقك استخدامها غدًا.',
  },
  {
    key: 'management',
    icon: 'people',
    title: 'Management',
    titleAr: 'الإدارة',
    blurb: 'Leadership, digital transformation, organizational behavior and coaching that build high-performing, future-ready teams.',
    blurbAr: 'القيادة والتحول الرقمي والسلوك التنظيمي والتدريب لبناء فرق عالية الأداء وجاهزة للمستقبل.',
  },
];

export const companies = [
  { name: 'Vodafone', name_ar: 'فودافون', category: 'client' },
  { name: 'Banque du Caire', name_ar: 'بنك القاهرة', category: 'client' },
  { name: 'Emirates Auction', name_ar: 'مزاد الإمارات', category: 'client' },
  { name: 'Delivery Hero', name_ar: 'دليفري هيرو', category: 'client' },
  { name: 'United Nations', name_ar: 'الأمم المتحدة', category: 'institution' },
  { name: 'EBRD', name_ar: 'البنك الأوروبي لإعادة الإعمار', category: 'institution' },
  { name: 'American University in Cairo', name_ar: 'الجامعة الأمريكية بالقاهرة', category: 'institution' },
  { name: 'Swiss School of Management', name_ar: 'المدرسة السويسرية للإدارة', category: 'institution' },
  { name: 'Al Jazeera Media Institute', name_ar: 'معهد الجزيرة للإعلام', category: 'institution' },
  { name: 'ESLSCA Business School', name_ar: 'كلية إسلسكا لإدارة الأعمال', category: 'institution' },
  { name: 'Cairo University', name_ar: 'جامعة القاهرة', category: 'institution' },
  { name: 'German University in Cairo', name_ar: 'الجامعة الألمانية بالقاهرة', category: 'institution' },
];

export const topics = [
  { title: 'Digital Marketing Strategy', title_ar: 'استراتيجية التسويق الرقمي', category: 'marketing', description: 'Building full-funnel digital strategies that connect brand, demand generation and revenue.' },
  { title: 'Social Media Marketing', title_ar: 'التسويق عبر وسائل التواصل', category: 'marketing', description: 'Content, community and paid social across Meta, TikTok, LinkedIn and X.' },
  { title: 'E-Commerce & Growth', title_ar: 'التجارة الإلكترونية والنمو', category: 'marketing', description: 'Conversion, retention and growth loops for online sales — a 300% YoY track record.' },
  { title: 'Marketing Analytics', title_ar: 'تحليلات التسويق', category: 'marketing', description: 'From data to decisions: attribution, dashboards and measurable ROI.' },
  { title: 'AI for Business', title_ar: 'الذكاء الاصطناعي للأعمال', category: 'ai', description: 'Practical adoption of AI to automate, personalise and scale operations.' },
  { title: 'AI in Marketing', title_ar: 'الذكاء الاصطناعي في التسويق', category: 'ai', description: 'Using generative AI for content, campaigns, insights and customer experience.' },
  { title: 'Prompt Engineering', title_ar: 'هندسة الأوامر', category: 'ai', description: 'Getting reliable, high-quality output from large language models.' },
  { title: 'Digital Transformation', title_ar: 'التحول الرقمي', category: 'management', description: 'Leading organisations through change, culture and new operating models.' },
  { title: 'Leadership & Management', title_ar: 'القيادة والإدارة', category: 'management', description: 'Developing leaders, high-performing teams and a results culture.' },
  { title: 'Organizational Behavior', title_ar: 'السلوك التنظيمي', category: 'management', description: 'People, motivation and corporate values that drive performance.' },
  { title: 'Coaching & Human Development', title_ar: 'التدريب والتنمية البشرية', category: 'management', description: 'Certified professional coaching for individuals and teams.' },
  { title: 'Personal Branding', title_ar: 'العلامة الشخصية', category: 'marketing', description: 'Positioning professionals and executives as credible authorities.' },
];

// Admin recipients fallback (empty until managed in the dashboard / D1).
export const admins = [];

export const certificates = [
  { title: 'MBA — Global Business', title_ar: 'ماجستير إدارة الأعمال', issuer: 'ESLSCA Business School', year: '2012' },
  { title: 'Google Certified Partner', title_ar: 'شريك معتمد من جوجل', issuer: 'Google', year: '' },
  { title: 'Certified Professional Coach', title_ar: 'مدرب محترف معتمد', issuer: 'ICF-aligned', year: '' },
  { title: 'Thomas Certified Assessor', title_ar: 'مُقيّم معتمد من توماس', issuer: 'Thomas International', year: '' },
  { title: 'UN Marketing Consultant', title_ar: 'مستشار تسويق للأمم المتحدة', issuer: 'United Nations', year: '' },
  { title: 'EBRD Marketing Consultant', title_ar: 'مستشار تسويق للبنك الأوروبي', issuer: 'EBRD', year: '' },
  { title: 'Pre-Masters in IT', title_ar: 'ما قبل الماجستير في تكنولوجيا المعلومات', issuer: 'Information Technology Institute (ITI)', year: '' },
  { title: 'B.Sc. Engineering', title_ar: 'بكالوريوس الهندسة', issuer: 'Cairo University', year: '' },
];
