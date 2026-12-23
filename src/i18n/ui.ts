export const languages = {
  en: 'EN',
  id: 'ID',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const langList = Object.keys(languages) as Lang[];

/** A string written in every supported language. */
export type Localized = Record<Lang, string>;

export const ui = {
  en: {
    'meta.description': 'Backend developer building APIs, databases and admin dashboards for business systems.',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',
    'theme.toggle': 'Toggle dark / light theme',
    'palette.open': 'Open command menu',
    'palette.placeholder': 'Type a command or search…',
    'palette.nav': 'Go to',
    'palette.actions': 'Actions',
    'palette.theme': 'Toggle dark / light theme',
    'palette.empty': 'Nothing found. Psst, try typing “hire” 👀',
    'palette.hireToast': 'Created 🎉 Thanks! Let’s talk, my contacts are right below.',
    'lang.switch': 'Baca dalam Bahasa Indonesia',
    'hero.available': 'Open to new opportunities',
    'hero.cta.projects': 'See my work',
    'hero.cta.contact': 'Contact me',
    'hero.cv': 'Download CV',
    'stats.years': 'Years of experience',
    'stats.projects': 'Production systems',
    'stats.focus': 'Focus',
    'stats.focusValue': 'API + CMS',
    'about.title': 'About me',
    'skills.title': 'Tech stack',
    'bento.location': 'Based in',
    'api.label': 'API playground',
    'api.hint': 'Click an endpoint',
    'api.curl': 'Copy as curl',
    'skills.hint': 'Show projects that use {skill}',
    'skills.clickHint': 'click a skill to see the projects',
    'bento.status': 'Status',
    'projects.title': 'Selected projects',
    'projects.subtitle': 'Systems I built end to end: the API and the admin dashboard that runs on it.',
    'projects.filter.all': 'All',
    'projects.filter.label': 'Filter projects',
    'projects.filter.clear': 'Clear skill filter',
    'projects.read': 'Read case study',
    'projects.empty': 'No projects match this filter.',
    'project.role': 'Role',
    'project.period': 'Period',
    'project.status': 'Status',
    'project.stack': 'Stack',
    'project.highlights': 'Key features',
    'project.back': 'All projects',
    'project.next': 'Next project',
    'project.fallback': 'This case study is only available in English for now.',
    'experience.title': 'Experience',
    'education.title': 'Education',
    'certifications.title': 'Certifications',
    'languages.title': 'Languages',
    'contact.title': "Let's work together",
    'contact.subtitle': 'Got a role or a project in mind? The fastest way to reach me is WhatsApp or email.',
    'contact.whatsapp': 'Chat on WhatsApp',
    'contact.email': 'Send an email',
    'contact.copy': 'Copy email',
    'contact.copied': 'Copied!',
    'contact.waMessage': "Hi {name}, I saw your portfolio and I'd like to talk about an opportunity.",
    'contact.mailSubject': 'Opportunity from your portfolio',
    'footer.built': 'Built with Astro · Deployed on Vercel',
  },
  id: {
    'meta.description': 'Backend developer yang membangun API, database, dan dashboard admin untuk sistem bisnis.',
    'nav.about': 'Tentang',
    'nav.projects': 'Project',
    'nav.experience': 'Pengalaman',
    'nav.contact': 'Kontak',
    'theme.toggle': 'Ganti tema gelap / terang',
    'palette.open': 'Buka menu perintah',
    'palette.placeholder': 'Ketik perintah atau cari…',
    'palette.nav': 'Buka',
    'palette.actions': 'Aksi',
    'palette.theme': 'Ganti tema gelap / terang',
    'palette.empty': 'Tidak ditemukan. Psst, coba ketik “hire” 👀',
    'palette.hireToast': 'Created 🎉 Terima kasih! Yuk ngobrol, kontak saya ada di bawah.',
    'lang.switch': 'Read in English',
    'hero.available': 'Terbuka untuk peluang baru',
    'hero.cta.projects': 'Lihat project',
    'hero.cta.contact': 'Hubungi saya',
    'hero.cv': 'Unduh CV',
    'stats.years': 'Tahun pengalaman',
    'stats.projects': 'Sistem production',
    'stats.focus': 'Fokus',
    'stats.focusValue': 'API + CMS',
    'about.title': 'Tentang saya',
    'skills.title': 'Tech stack',
    'bento.location': 'Domisili',
    'api.label': 'API playground',
    'api.hint': 'Klik salah satu endpoint',
    'api.curl': 'Salin curl',
    'skills.hint': 'Lihat project yang memakai {skill}',
    'skills.clickHint': 'klik skill untuk melihat project-nya',
    'bento.status': 'Status',
    'projects.title': 'Project pilihan',
    'projects.subtitle': 'Sistem yang saya bangun dari awal sampai akhir: API-nya dan dashboard admin di atasnya.',
    'projects.filter.all': 'Semua',
    'projects.filter.label': 'Filter project',
    'projects.filter.clear': 'Hapus filter skill',
    'projects.read': 'Baca studi kasus',
    'projects.empty': 'Tidak ada project untuk filter ini.',
    'project.role': 'Peran',
    'project.period': 'Periode',
    'project.status': 'Status',
    'project.stack': 'Stack',
    'project.highlights': 'Fitur utama',
    'project.back': 'Semua project',
    'project.next': 'Project berikutnya',
    'project.fallback': 'Studi kasus ini untuk sementara hanya tersedia dalam bahasa Inggris.',
    'experience.title': 'Pengalaman',
    'education.title': 'Pendidikan',
    'certifications.title': 'Sertifikasi',
    'languages.title': 'Bahasa',
    'contact.title': 'Mari bekerja sama',
    'contact.subtitle': 'Punya lowongan atau project? Cara tercepat menghubungi saya lewat WhatsApp atau email.',
    'contact.whatsapp': 'Chat via WhatsApp',
    'contact.email': 'Kirim email',
    'contact.copy': 'Salin email',
    'contact.copied': 'Tersalin!',
    'contact.waMessage': 'Halo {name}, saya melihat portfolio Anda dan ingin berdiskusi tentang sebuah peluang.',
    'contact.mailSubject': 'Peluang dari portfolio Anda',
    'footer.built': 'Dibuat dengan Astro · Di-deploy di Vercel',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

/**
 * Returns a translator for the given language.
 */
export function useTranslations(lang: Lang): (key: UiKey) => string {
  return (key) => ui[lang][key] ?? ui[defaultLang][key];
}

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/**
 * Swaps the language prefix of a path, e.g. /en/projects/edufy -> /id/projects/edufy.
 */
export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && isLang(parts[0])) {
    parts[0] = target;
  } else {
    parts.unshift(target);
  }

  return `/${parts.join('/')}/`;
}
