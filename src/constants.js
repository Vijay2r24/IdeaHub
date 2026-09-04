// ─────────────────────────────────────────────
// ASSETS / BRAND CONFIG
// ─────────────────────────────────────────────
export const LOGO_SRC = '/b2y-logo.png';

// ─────────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────────
export const ROUTES = {
  HOME:    '/',
  SUBMIT:  '/submit',
  PRIVACY: '/privacy-policy',
  TERMS:   '/terms-of-service',
};

// ─────────────────────────────────────────────
// EMAILJS CONFIG
// ─────────────────────────────────────────────
export const EMAILJS = {
  SERVICE_ID:  'service_60vtfpn',
  TEMPLATE_ID: 'template_qlot2jb',
  PUBLIC_KEY:  'x3xhrCr3giGJONW02',
};

// ─────────────────────────────────────────────
// CONTACT DATA
// ─────────────────────────────────────────────
export const CONTACT = {
  EMAIL:             'Info@b2yinfy.com',
  PHONE_DISPLAY:     '+91 8919906085',
  PHONE_TEL:         '+918919906085',
  ADDRESS_BENGALURU: 'Saket Callipolis, Sarjapur - Marathahalli Road, Bengaluru 560035',
  ADDRESS_HYDERABAD: 'Providence Chamber Apartments, Begumpet, Hyderabad 500016',
};

// ─────────────────────────────────────────────
// SOCIAL LINKS
// ─────────────────────────────────────────────
export const SOCIAL_LINKS = {
  LINKEDIN:  'https://www.linkedin.com/company/b2yinfy/',
  TWITTER:   'https://x.com/b2yinfy',
  FACEBOOK:  'https://www.facebook.com/b2yinfysolutions',
  INSTAGRAM: 'https://www.instagram.com/b2yinfysolutions',
  YOUTUBE:   'https://www.youtube.com/watch?v=OSG3sdSiOi8',
  WHATSAPP:  'https://www.whatsapp.com/channel/0029VaZpddKF1YlQjvFsbH2A',
};

// ─────────────────────────────────────────────
// ORBIT ITEM STYLES & POSITIONS  (visual config)
// ─────────────────────────────────────────────
export const ORBIT_ITEM_CONFIG = [
  { key: 'Technical',     color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400', x: '50%', y: '10%' },
  { key: 'Non-Technical', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',   x: '72%', y: '30%' },
  { key: 'Business',      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',       x: '74%', y: '70%' },
  { key: 'Product',       color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400', x: '50%', y: '88%' },
  { key: 'Process',       color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400', x: '8%',  y: '70%' },
  { key: 'Recognition',   color: 'bg-amber-500/20 text-amber-600 dark:text-amber-400',   x: '10%', y: '30%' },
];

// ─────────────────────────────────────────────
// FORM DEFAULTS
// ─────────────────────────────────────────────
export const INITIAL_FORM = {
  submitterName:      '',
  email:              '',
  contactNumber:      '',
  category:           '',
  description:        '',
  problem:            '',
  solution:           '',
  impact:             '',
  additionalComments: '',
};

// ─────────────────────────────────────────────
// SUBMIT BEHAVIOUR CONFIG
// ─────────────────────────────────────────────
export const SUBMIT_CONFIG = {
  EMAILJS_TITLE_FALLBACK: 'IDEA HUB Submission',
  EMAILJS_ORIGINAL_WORK:  'Submitted via Idea Hub Form',
  DEFAULT_COMMENTS:       'N/A',
  REDIRECT_DELAY_MS:      2500,
};
