import type { Localized } from '../i18n/ui';

/**
 * Everything about you that is not a project lives here.
 * Lines marked TODO still hold placeholder values.
 */
export const profile = {
  name: 'Rinaldi Putra',
  shortName: 'Rinaldi',
  handle: 'rinaldi',
  title: {
    en: 'Backend Developer',
    id: 'Backend Developer',
  } satisfies Localized,
  tagline: {
    en: 'I build the backend behind business systems: APIs, databases and the admin dashboards teams rely on every day.',
    id: 'Saya membangun backend untuk sistem bisnis: API, database, dan dashboard admin yang dipakai tim setiap hari.',
  } satisfies Localized,
  about: {
    en: [
      'Backend developer with 5+ years of experience building business systems for banking, automotive and entertainment companies, from a nationwide ATM monitoring system for a BRI subsidiary to a learning platform used by three schools.',
      'I own features end to end: database design, the REST API and the admin dashboard on top of it. Recent work includes a film rights and revenue platform managing 500+ films, an AI English tutor, cinema ticketing and a multi-tenant LMS. I like turning manual, spreadsheet-driven processes into reliable, automated systems.',
    ],
    id: [
      'Backend developer dengan pengalaman 5+ tahun membangun sistem bisnis untuk perusahaan perbankan, otomotif, dan hiburan, mulai dari sistem monitoring ATM berskala nasional untuk anak usaha BRI sampai platform belajar yang dipakai tiga sekolah.',
      'Saya memegang fitur secara utuh: desain database, REST API, sampai dashboard admin di atasnya. Pekerjaan terbaru saya antara lain platform hak film dan bagi hasil yang mengelola 500+ film, AI English tutor, tiket bioskop, dan LMS multi-organisasi. Saya senang mengubah proses manual berbasis spreadsheet menjadi sistem yang andal dan otomatis.',
    ],
  } satisfies Record<keyof Localized, string[]>,
  location: 'Jakarta, Indonesia',
  careerStartYear: 2021,
  contact: {
    whatsapp: '6285156881208',
    email: 'rinaldiputra0812@gmail.com',
  },
  socials: [
    { label: 'GitHub', url: 'https://github.com/rinaldiputra08' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rinaldi-putra/' },
  ],
  /** Put the PDF files in public/cv/ and set the paths, e.g. '/cv/cv-en.pdf'. Leave null to hide the button. */
  cv: {
    en: '/cv/Rinaldi%20Putra%20-%20Backend%20Developer%20CV.pdf' as string | null,
    id: '/cv/Rinaldi%20Putra%20-%20Backend%20Developer%20CV.pdf' as string | null,
  },
};

export const skills: { group: Localized; items: string[] }[] = [
  {
    group: { en: 'Backend', id: 'Backend' },
    items: ['PHP', 'Laravel', 'CodeIgniter', 'REST API', 'MySQL', 'PostgreSQL', 'Redis', 'Queues & Jobs', 'PHPUnit'],
  },
  {
    group: { en: 'CMS & Frontend', id: 'CMS & Frontend' },
    items: ['React', 'Inertia.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Blade'],
  },
  {
    group: { en: 'Integrations', id: 'Integrasi' },
    items: ['AWS S3', 'Zoom SDK', 'Laravel WebSockets', 'Xendit', 'Pusher / WebSocket', 'Firebase', 'OpenAI / LLM', 'Google Speech'],
  },
  {
    group: { en: 'Practices', id: 'Praktik' },
    items: ['Database design', 'Query optimization', 'Approval workflows', 'Role & permission', 'Audit log', 'Clean architecture', 'Git'],
  },
];

export const experience: {
  company: string;
  role: Localized;
  period: Localized;
  points: Localized[];
}[] = [
  {
    company: 'PT Falcon Pictures',
    role: { en: 'Web Developer (Backend)', id: 'Web Developer (Backend)' },
    period: { en: 'Nov 2022 – Present', id: 'Nov 2022 – Sekarang' },
    points: [
      {
        en: 'Built the API and CMS for a film rights and revenue platform that manages 500+ films, replacing spreadsheets for licensing contracts and calculating each party\'s revenue share automatically.',
        id: 'Membangun API dan CMS platform hak film dan pendapatan yang mengelola 500+ film, menggantikan spreadsheet untuk kontrak lisensi dan menghitung bagi hasil tiap pihak secara otomatis.',
      },
      {
        en: 'Built the backend of an AI English tutor: speech-to-text, pronunciation scoring, LLM feedback on answers and per-user AI usage tracking to keep costs in check.',
        id: 'Membangun backend AI English tutor: speech-to-text, penilaian pengucapan, umpan balik LLM untuk jawaban, dan pencatatan pemakaian AI per user agar biaya terkendali.',
      },
      {
        en: 'Built cinema ticketing and merchandise services for the KlikFilm app (partner showtime sync, orders, invoices, product variants) and Cinetica, an offline-first ticketing and POS platform for small cinemas.',
        id: 'Membangun layanan tiket bioskop dan merchandise untuk aplikasi KlikFilm (sinkronisasi jadwal mitra, order, invoice, varian produk) dan Cinetica, platform tiket dan POS offline-first untuk bioskop kecil.',
      },
      {
        en: 'Built a music royalty platform: multi-currency revenue from streaming platforms, expense approvals, advance recoupment, royalty statements and an analytics portal for artists and composers.',
        id: 'Membangun platform royalti musik: pendapatan multi-mata uang dari platform streaming, approval biaya, pemotongan advance, laporan royalti, dan portal analitik untuk artis dan komposer.',
      },
      {
        en: 'Built Edufy, a multi-tenant LMS used by 3 schools: Zoom classes in the browser, auto-scored try-outs, video courses, online payments and AI question generation from documents.',
        id: 'Membangun Edufy, LMS multi-organisasi yang dipakai 3 sekolah: kelas Zoom di browser, try-out bernilai otomatis, kursus video, pembayaran online, dan pembuatan soal dengan AI dari dokumen.',
      },
      {
        en: 'Maintain these systems in production, fixing bugs and optimizing slow queries and endpoints.',
        id: 'Memelihara sistem-sistem ini di production, memperbaiki bug serta mengoptimasi query dan endpoint yang lambat.',
      },
    ],
  },
  {
    company: 'PT Honda Bintaro',
    role: { en: 'Web Developer', id: 'Web Developer' },
    period: { en: 'Aug 2022 – Oct 2022', id: 'Agu 2022 – Okt 2022' },
    points: [
      {
        en: 'Built HBRO Mart, the employee cooperative app: savings and loans, in-store sales with QR code payments, vouchers, consignment goods, monthly closing and financial reports.',
        id: 'Membangun HBRO Mart, aplikasi koperasi karyawan: simpan pinjam, penjualan toko dengan pembayaran QR code, voucher, barang titipan, closing bulanan, dan laporan keuangan.',
      },
      {
        en: 'Wrote PHPUnit tests for the financial logic to catch regressions before each release.',
        id: 'Menulis test PHPUnit untuk logika keuangan agar regresi tertangkap sebelum rilis.',
      },
    ],
  },
  {
    company: 'PT Bringin Inti Teknologi (BRI Group)',
    role: { en: 'Web Developer (Backend)', id: 'Web Developer (Backend)' },
    period: { en: 'Aug 2021 – Aug 2022', id: 'Agu 2021 – Agu 2022' },
    points: [
      {
        en: 'Built backend services in Laravel for Project Vulcan, a system that tracks ATMs across Indonesia.',
        id: 'Membangun layanan backend Laravel untuk Project Vulcan, sistem pelacakan ATM di seluruh Indonesia.',
      },
      {
        en: 'Built e-commerce APIs for Pasar.id, a BRI platform that brings traditional markets online.',
        id: 'Membangun API e-commerce untuk Pasar.id, platform BRI yang membawa pasar tradisional ke transaksi digital.',
      },
      {
        en: 'Led the rewrite of the internal e-Office app in CodeIgniter, replacing legacy code with a cleaner, faster structure.',
        id: 'Memimpin penulisan ulang aplikasi e-Office internal dengan CodeIgniter, mengganti kode lama dengan struktur yang lebih rapi dan cepat.',
      },
      {
        en: 'Rebuilt the company website and its CMS from Figma designs.',
        id: 'Membangun ulang website perusahaan beserta CMS-nya dari desain Figma.',
      },
    ],
  },
];

export const education: { school: string; program: Localized; period: Localized; note?: Localized }[] = [
  {
    school: 'Universitas Pelita Harapan',
    program: { en: "Bachelor's in Information Systems (evening program)", id: 'S1 Sistem Informasi (kelas eksekutif)' },
    period: { en: '2023 – Jan 2027 (expected)', id: '2023 – Jan 2027 (perkiraan)' },
    note: {
      en: 'Coursework completed, final defense pending · GPA 3.45 / 4.00 · studied while working full time',
      id: 'Seluruh mata kuliah selesai, menunggu sidang akhir · IPK 3,45 / 4,00 · kuliah sambil bekerja penuh waktu',
    },
  },
  {
    school: 'SMK Wikrama Bogor',
    program: { en: 'Software Engineering', id: 'Rekayasa Perangkat Lunak' },
    period: { en: '2018 – 2021', id: '2018 – 2021' },
    note: {
      en: 'Offered an academic scholarship for undergraduate study in Egypt',
      id: 'Mendapat tawaran beasiswa S1 ke Mesir',
    },
  },
];

export const certifications: { name: string; issuer: string; year?: string }[] = [
  { name: 'Databases: Relational Databases and SQL', issuer: 'Stanford Online', year: '2024' },
  { name: 'The Value of Business Models', issuer: 'Delft University of Technology', year: '2024' },
  { name: 'Backend Programming', issuer: 'Kominfo × Progate' }, // TODO: year
];


export const spokenLanguages: Localized = {
  en: 'Indonesian (native), English, Arabic',
  id: 'Indonesia (ibu), Inggris, Arab',
};
