export type Locale = 'id' | 'en';

export interface ServiceItem {
  number: string;
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  bestFor: string;
  deliverables: string[];
}

export interface WorkItem {
  number: string;
  category: string;
  year: string;
  clientType: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  stack: string[];
  aspect: 'tall' | 'wide' | 'square';
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface ClientItem {
  name: string;
  sector: string;
  logo: string;
  alt: string;
}

export interface ProductSlide {
  code: string;
  label: string;
  image: string;
  alt: string;
}

export interface ProductModule {
  code: string;
  title: string;
  items: string[];
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    services: string;
    clients: string;
    products: string;
    process: string;
    contact: string;
    cta: string;
    railLabel: string;
    drawerTitle: string;
    menuOpen: string;
    menuClose: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    eyebrow: string;
    verticalRail: string;
    headlineLine1: string;
    headlineAccent: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    downloadPdf: string;
    trustBadges: string[];
    scrollLabel: string;
    establishedLabel: string;
    establishedValue: string;
    locationLabel: string;
    focusLabel: string;
    focusValue: string;
  };
  about: {
    index: string;
    verticalLabel: string;
    title: string;
    lead: string;
    body1: string;
    body2: string;
    metrics: Array<{ value: string; label: string }>;
    pillarsTitle: string;
    pillars: Array<{ title: string; desc: string }>;
  };
  services: {
    index: string;
    verticalLabel: string;
    title: string;
    subtitle: string;
    bestForLabel: string;
    deliverablesLabel: string;
    items: ServiceItem[];
  };
  clients: {
    index: string;
    verticalLabel: string;
    title: string;
    subtitle: string;
    pauseLabel: string;
    playLabel: string;
    items: ClientItem[];
  };
  products: {
    index: string;
    verticalLabel: string;
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    imageAlt: string;
    slides: ProductSlide[];
    highlightsLabel: string;
    highlights: string[];
    modulesLabel: string;
    modules: ProductModule[];
    requestDemoCta: string;
    demoNote: string;
  };
  process: {
    index: string;
    verticalLabel: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  contact: {
    index: string;
    verticalLabel: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    addressLabel: string;
    addressValue: string;
    mapsLink: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    sendingButton: string;
    whatsappButton: string;
    downloadPdf: string;
    formMicroCopy: string;
    formSuccessTitle: string;
    formSuccess: string;
    formErrorTitle: string;
    formError: string;
    closeModal: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
  errors: {
    notFound: {
      code: string;
      verticalLabel: string;
      title: string;
      description: string;
      homeCta: string;
      servicesCta: string;
      contactCta: string;
    };
    serverError: {
      code: string;
      verticalLabel: string;
      title: string;
      description: string;
      homeCta: string;
      retryCta: string;
      contactCta: string;
    };
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  id: {
    meta: {
      title: 'PT Digital Teknologi Multiguna (DTM) — Solusi Software & Sistem Bisnis',
      description:
        'PT Digital Teknologi Multiguna (DTM) adalah perusahaan pengembang software, aplikasi, dan solusi IT di BSD City sejak 2020. Melayani Web Development, Mobile App, Custom Software, dan System Integration.',
    },
    nav: {
      about: 'Tentang',
      services: 'Layanan',
      clients: 'Klien',
      products: 'Produk Baru',
      process: 'Proses',
      contact: 'Kontak',
      cta: 'Konsultasi',
      railLabel: 'MENU — NAVIGASI',
      drawerTitle: 'NAVIGASI DTM',
      menuOpen: 'Buka menu',
      menuClose: 'Tutup menu',
      themeLight: 'Mode Terang',
      themeDark: 'Mode Gelap',
    },
    hero: {
      eyebrow: 'PT DIGITAL TEKNOLOGI MULTIGUNA',
      verticalRail: 'BSD CITY — SEJAK 2020 — SOLUSI DIGITAL B2B',
      headlineLine1: 'Membangun Sistem',
      headlineAccent: 'Andal',
      headlineLine2: 'untuk Bisnis Anda.',
      subheadline:
        'Berdiri sejak pertengahan 2020 di BSD City, kami membantu perusahaan membangun website, aplikasi mobile, software kustom, hingga integrasi sistem agar operasional bisnis berjalan lebih rapi dan efisien.',
      primaryCta: 'Diskusikan Proyek Anda',
      secondaryCta: 'Lihat Layanan',
      downloadPdf: 'Unduh Profil Perusahaan (PDF)',
      trustBadges: [
        'Perusahaan Resmi Berbadan Hukum PT',
        'Siap NDA',
        'Garansi & Maintenance',
      ],
      scrollLabel: 'GULIR KE BAWAH',
      establishedLabel: 'Berdiri',
      establishedValue: 'Pertengahan 2020',
      locationLabel: 'Lokasi',
      focusLabel: 'Fokus Utama',
      focusValue: 'Pembuatan Website, Aplikasi & Integrasi Sistem',
    },
    about: {
      index: '01',
      verticalLabel: '01 / TENTANG DTM',
      title: 'Mitra Teknologi yang Tumbuh Bersama Bisnis Anda.',
      lead: 'Berdiri sejak pertengahan 2020 di BSD City, Tangerang Selatan, PT Digital Teknologi Multiguna (DTM) hadir membantu perusahaan menerjemahkan kebutuhan bisnis menjadi sistem digital yang praktis dan siap pakai.',
      body1:
        'Bagi kami, teknologi harus memudahkan pekerjaan, bukan justru menambah rumit. Karena itu, setiap sistem kami rancang agar mudah digunakan oleh tim Anda, aman datanya, dan siap mengikuti perkembangan perusahaan.',
      body2:
        'Mulai dari bisnis yang sedang berkembang hingga korporasi besar, kami mendampingi dari tahap perencanaan, pembuatan sistem, sampai perawatan rutin setelah sistem digunakan.',
      metrics: [
        { value: '2020', label: 'Berdiri di BSD City' },
        { value: '04', label: 'Layanan Utama' },
        { value: '100%', label: 'Sesuai Kebutuhan Bisnis' },
      ],
      pillarsTitle: 'Prinsip Kerja Kami',
      pillars: [
        {
          title: 'Struktur Sistem Rapi',
          desc: 'Dibangun dengan fondasi yang bersih agar mudah dikembangkan lagi saat bisnis Anda bertambah besar.',
        },
        {
          title: 'Sesuai Alur Kerja Nyata',
          desc: 'Sistem mengikuti cara kerja tim Anda di lapangan, bukan memaksa tim menyesuaikan diri dengan template kaku.',
        },
        {
          title: 'Dukungan Jangka Panjang',
          desc: 'Kami tetap mendampingi setelah aplikasi rilis, mulai dari perbaikan kendala, update fitur, hingga maintenance rutin.',
        },
        {
          title: 'Aman & Stabil',
          desc: 'Dilengkapi pengaturan hak akses pengguna dan standar keamanan data agar operasional harian berjalan lancar.',
        },
      ],
    },
    services: {
      index: '02',
      verticalLabel: '02 / LAYANAN INTI',
      title: 'Empat Layanan Utama Kami.',
      subtitle:
        'Kami berfokus pada empat bidang utama agar setiap proyek ditangani secara mendalam dan tepat sasaran.',
      bestForLabel: 'Cocok untuk',
      deliverablesLabel: 'Yang Anda Dapatkan',
      items: [
        {
          number: '01',
          id: 'web-development',
          tag: 'WEB',
          title: 'Web Development',
          subtitle: 'Website Perusahaan, Portal Layanan & Toko Online',
          description:
            'Pembuatan website kustom yang cepat dibuka, aman, nyaman dilihat di HP maupun desktop, serta ramah mesin pencari (SEO) untuk mendukung pemasaran bisnis.',
          bestFor:
            'Perusahaan yang ingin tampil lebih meyakinkan di mata klien, membuat portal informasi, atau katalog produk B2B.',
          deliverables: [
            'Company Profile & Portal Web',
            'Toko Online & Katalog Produk',
            'Optimasi SEO & Keamanan SSL',
            'Panel Admin (CMS) Mudah Dikelola',
          ],
        },
        {
          number: '02',
          id: 'mobile-app',
          tag: 'MOBILE',
          title: 'Mobile App Development',
          subtitle: 'Aplikasi Android & iOS yang Nyaman Digunakan',
          description:
            'Pembuatan aplikasi mobile untuk pelanggan maupun tim lapangan dengan tampilan yang mudah dipahami, performa stabil, serta terhubung langsung ke sistem kantor.',
          bestFor:
            'Bisnis yang membutuhkan aplikasi layanan pelanggan atau aplikasi pelaporan tim lapangan secara langsung.',
          deliverables: [
            'Aplikasi Android & iOS',
            'Tampilan Nyaman & Mudah Dipakai',
            'Notifikasi & Pelacakan Lokasi (GPS)',
            'Rilis ke Google Play & App Store',
          ],
        },
        {
          number: '03',
          id: 'custom-software',
          tag: 'SYSTEM',
          title: 'Custom Software & Sistem Informasi',
          subtitle: 'Sistem Internal Sesuai Alur Kerja Perusahaan',
          description:
            'Pembuatan software dan sistem informasi berbasis web yang dirancang khusus mengikuti alur kerja perusahaan Anda agar bebas dari pekerjaan input berulang.',
          bestFor:
            'Tim yang masih memakai banyak file Excel terpisah, pencatatan manual, atau proses persetujuan (approval) yang lambat.',
          deliverables: [
            'Sistem Stok, ERP & Manajemen Klien',
            'Dashboard Laporan Harian & Real-Time',
            'Alur Persetujuan (Approval) Otomatis',
            'Pengaturan Hak Akses & Riwayat Aktivitas',
          ],
        },
        {
          number: '04',
          id: 'system-integration',
          tag: 'INTEGRATION',
          title: 'System Integration',
          subtitle: 'Menghubungkan Aplikasi, Server & Perawatan Sistem',
          description:
            'Menyatukan berbagai aplikasi, database, layanan pembayaran, hingga perangkat jaringan agar data antar-divisi tersambung otomatis, lengkap dengan perawatan rutin.',
          bestFor:
            'Perusahaan yang sudah memiliki beberapa aplikasi tetapi datanya belum tersambung satu sama lain.',
          deliverables: [
            'Integrasi API & Webhook Antar-Sistem',
            'Sinkronisasi & Migrasi Data Lama',
            'Maintenance & Pemantauan Sistem',
            'Integrasi Software & Perangkat Hardware',
          ],
        },
      ],
    },
    clients: {
      index: '03',
      verticalLabel: '03 / KLIEN KAMI',
      title: 'Dipercaya Berbagai Institusi & Perusahaan.',
      subtitle:
        'Mulai dari instansi pemerintah, perusahaan agribisnis, lembaga pendidikan, hingga asosiasi profesi.',
      pauseLabel: 'Jeda',
      playLabel: 'Putar',
      items: [
        {
          name: 'Kementerian Kehutanan RI',
          sector: 'Instansi Pemerintah',
          logo: '/images/clients/kemenhut.png',
          alt: 'Logo Kementerian Kehutanan Republik Indonesia',
        },
        {
          name: 'PT Astra Agro Lestari Tbk',
          sector: 'Agribisnis & Korporasi',
          logo: '/images/clients/astra-agro-lestari.png',
          alt: 'Logo PT Astra Agro Lestari Tbk',
        },
        {
          name: 'Taman Nasional Gunung Halimun Salak',
          sector: 'Konservasi & Kehutanan',
          logo: '/images/clients/tnghs.png',
          alt: 'Logo Taman Nasional Gunung Halimun Salak',
        },
        {
          name: 'Dispusip Kota Bandung',
          sector: 'Pemerintahan Daerah',
          logo: '/images/clients/dispusip-bandung.png',
          alt: 'Logo Dinas Perpustakaan dan Kearsipan Kota Bandung',
        },
        {
          name: 'Persatuan Nelayan Tradisional Indonesia',
          sector: 'Asosiasi & Maritim',
          logo: '/images/clients/pnti.png',
          alt: 'Logo Persatuan Nelayan Tradisional Indonesia (PNTI)',
        },
        {
          name: 'As-Syifa Boarding School',
          sector: 'Lembaga Pendidikan',
          logo: '/images/clients/assyfa.png',
          alt: 'Logo As-Syifa Boarding School',
        },
      ],
    },
    products: {
      index: '04',
      verticalLabel: '04 / PRODUK TERBARU',
      badge: 'PRODUK TERBARU • MANAJEMEN KEPATUHAN',
      title: 'Enterprise CMS',
      subtitle: 'Satu platform terpadu untuk memantau kepatuhan regulasi, K3/ISO, dan audit internal perusahaan.',
      description:
        'Dirancang untuk memudahkan tim manajemen, legal, dan K3 mengelola aturan perusahaan, masa berlaku dokumen, jadwal inspeksi (seperti ISO 45001), hingga penyelesaian temuan audit (CAPA) tanpa harus berpindah-pindah aplikasi.',
      imageAlt: 'Tampilan Dashboard Enterprise CMS — Ringkasan Kepatuhan',
      slides: [
        {
          code: '01',
          label: 'Ringkasan Kepatuhan',
          image: '/images/products/enterprise-cms-dashboard.webp',
          alt: 'Tampilan Dashboard Enterprise CMS — Ringkasan Kepatuhan',
        },
        {
          code: '02',
          label: 'Tindak Lanjut & Audit (CAPA)',
          image: '/images/products/enterprise-cms-capa.webp',
          alt: 'Tampilan Modul Tindak Lanjut & Audit (CAPA)',
        },
        {
          code: '03',
          label: 'Indikator Kinerja (KPI)',
          image: '/images/products/enterprise-cms-kpi.webp',
          alt: 'Tampilan Modul Indikator Kinerja (KPI)',
        },
      ],
      highlightsLabel: 'Keunggulan Utama',
      highlights: [
        'Pantauan skor kepatuhan, temuan terbuka, dan laporan insiden secara langsung',
        'Grafik tren kepatuhan serta pengingat otomatis sebelum dokumen kedaluwarsa',
        'Pencarian cepat lintas modul yang dilengkapi asisten AI (Command Search / Ask AI)',
      ],
      modulesLabel: 'Modul yang Tersedia',
      modules: [
        {
          code: '01',
          title: 'Regulasi & KPI',
          items: ['Regulation', 'Legal', 'KPI'],
        },
        {
          code: '02',
          title: 'Operasional',
          items: ['Master Doc', 'Assessment', 'Mapping', 'Monitoring', 'Training'],
        },
        {
          code: '03',
          title: 'Audit & CAPA',
          items: ['Audit Plan', 'Findings', 'CAPA'],
        },
      ],
      requestDemoCta: 'Jadwalkan Demo Enterprise CMS',
      demoNote: 'Hubungi tim kami untuk melihat langsung alur kerja sistem dan menyesuaikannya dengan kebutuhan perusahaan Anda.',
    },
    process: {
      index: '05',
      verticalLabel: '05 / PROSES KERJA',
      title: 'Alur Kerja yang Jelas & Terukur.',
      subtitle:
        'Setiap tahap pengerjaan disepakati bersama sejak awal agar jadwal, biaya, dan hasilnya sesuai harapan.',
      steps: [
        {
          number: '01',
          title: 'Diskusi & Pemetaan',
          duration: 'Tahap 1',
          description:
            'Memahami masalah operasional, target bisnis, dan menyusun rencana fitur bersama tim Anda.',
        },
        {
          number: '02',
          title: 'Perancangan & Desain',
          duration: 'Tahap 2',
          description:
            'Membuat gambaran alur aplikasi, desain tampilan, serta struktur database sebelum masuk ke tahap coding.',
        },
        {
          number: '03',
          title: 'Pembuatan & Uji Coba',
          duration: 'Tahap 3',
          description:
            'Pengerjaan bertahap disertai demo rutin dan uji coba fitur untuk memastikan semuanya berjalan lancar.',
        },
        {
          number: '04',
          title: 'Peluncuran & Pendampingan',
          duration: 'Tahap 4',
          description:
            'Sistem siap digunakan di server produksi, lengkap dengan training tim dan maintenance berkelanjutan.',
        },
      ],
    },
    contact: {
      index: '06',
      verticalLabel: '06 / HUBUNGI KAMI',
      title: 'Ingin Diskusi Soal Kebutuhan Sistem Perusahaan Anda?',
      subtitle:
        'Ceritakan gambaran proyek atau kendala operasional Anda. Tim PT Digital Teknologi Multiguna siap membantu mencarikan solusi yang paling pas.',
      infoTitle: 'Informasi Kantor',
      addressLabel: 'Alamat',
      addressValue:
        'BSD City, Jl. Komp. BSD Sektor 14, Kec. Serpong, Kota Tangerang Selatan, Banten 15111',
      mapsLink: 'Buka di Google Maps',
      phoneLabel: 'Telepon',
      phoneValue: '(021) 5316-0529',
      emailLabel: 'Email',
      emailValue: 'info@ilisium.co.id',
      hoursLabel: 'Jam Operasional',
      hoursValue: 'Senin – Jumat, 09.00 – 17.30 WIB',
      formTitle: 'Kirim Pesan Konsultasi',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Nama Anda',
      companyLabel: 'Perusahaan / Instansi',
      companyPlaceholder: 'Nama perusahaan',
      emailInputLabel: 'Email',
      emailPlaceholder: 'nama@perusahaan.co.id',
      whatsappLabel: 'Nomor WhatsApp',
      whatsappPlaceholder: '0812-3456-7890',
      serviceLabel: 'Layanan yang Dibutuhkan',
      serviceOptions: [
        'Web Development',
        'Mobile App Development',
        'Custom Software & Sistem Informasi',
        'System Integration',
      ],
      messageLabel: 'Ceritakan Kebutuhan Anda',
      messagePlaceholder: 'Jelaskan secara singkat tujuan, fitur yang diinginkan, atau target waktu pengerjaan...',
      submitButton: 'Kirim Pesan',
      sendingButton: 'Mengirim...',
      whatsappButton: 'Chat WhatsApp Langsung',
      downloadPdf: 'Unduh Profil Perusahaan (PDF)',
      formMicroCopy:
        'Balasan maksimal 1×24 jam di hari kerja • Konsultasi awal gratis & kerahasiaan data terjaga (siap NDA).',
      formSuccessTitle: 'Pesan Berhasil Terkirim!',
      formSuccess:
        'Terima kasih! Pesan Anda sudah kami terima. Tim DTM akan segera menghubungi Anda.',
      formErrorTitle: 'Pengiriman Pesan Gagal',
      formError:
        'Maaf, terjadi kendala saat mengirim pesan. Silakan coba lagi atau hubungi kami langsung melalui WhatsApp.',
      closeModal: 'Tutup',
    },
    footer: {
      tagline: 'Pembuatan Website, Aplikasi & Integrasi Sistem — BSD City, Indonesia.',
      rights: 'PT Digital Teknologi Multiguna. Seluruh hak cipta dilindungi.',
      backToTop: 'Kembali ke Atas',
    },
    errors: {
      notFound: {
        code: '404',
        verticalLabel: 'ERROR 404 / HALAMAN TIDAK DITEMUKAN',
        title: 'Halaman yang Anda Cari Tidak Ditemukan.',
        description:
          'Tautan mungkin sudah dipindahkan, berubah alamat, atau halaman tersebut sudah tidak tersedia. Silakan kembali ke beranda atau jelajahi layanan kami.',
        homeCta: 'Kembali ke Beranda',
        servicesCta: 'Lihat Layanan',
        contactCta: 'Hubungi Tim DTM',
      },
      serverError: {
        code: '500',
        verticalLabel: 'ERROR 500 / GANGGUAN SISTEM',
        title: 'Terjadi Gangguan Sementara pada Sistem.',
        description:
          'Permintaan Anda belum dapat diproses saat ini karena kendala teknis sementara. Silakan muat ulang halaman atau hubungi tim kami jika kendala berlanjut.',
        homeCta: 'Kembali ke Beranda',
        retryCta: 'Muat Ulang Halaman',
        contactCta: 'Hubungi Tim DTM',
      },
    },
  },
  en: {
    meta: {
      title: 'PT Digital Teknologi Multiguna (DTM) — B2B Software & Technology Partner',
      description:
        'PT Digital Teknologi Multiguna (DTM) is a B2B software engineering and technology solutions company in BSD City since 2020. Specializing in Web Development, Mobile Apps, Custom Software, and System Integration.',
    },
    nav: {
      about: 'About',
      services: 'Services',
      clients: 'Clients',
      products: 'New Products',
      process: 'Process',
      contact: 'Contact',
      cta: 'Consult',
      railLabel: 'MENU — NAVIGATION',
      drawerTitle: 'DTM NAVIGATION',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeLight: 'Light Mode',
      themeDark: 'Dark Mode',
    },
    hero: {
      eyebrow: 'PT DIGITAL TEKNOLOGI MULTIGUNA',
      verticalRail: 'BSD CITY — EST. 2020 — B2B DIGITAL SOLUTIONS',
      headlineLine1: 'Engineering',
      headlineAccent: 'Precision',
      headlineLine2: 'Systems for Modern Business.',
      subheadline:
        'Your technology partner since mid-2020 in BSD City. We design and build web platforms, mobile applications, custom software, and system integrations that elevate enterprise efficiency.',
      primaryCta: 'Discuss Your Project',
      secondaryCta: 'Explore Capabilities',
      downloadPdf: 'Download Profile (PDF)',
      trustBadges: [
        'Registered PT Entity (Est. 2020)',
        'NDA-Ready',
        'Warranty & Maintenance',
      ],
      scrollLabel: 'SCROLL DOWN',
      establishedLabel: 'Established',
      establishedValue: 'Mid-2020',
      locationLabel: 'Location',
      focusLabel: 'Core Focus',
      focusValue: 'Software Engineering & System Integration',
    },
    about: {
      index: '01',
      verticalLabel: '01 / ABOUT DTM',
      title: 'Digital Foundations Built to Scale Alongside Your Business.',
      lead: 'Founded in mid-2020 in BSD City, South Tangerang, PT Digital Teknologi Multiguna (DTM) operates as a technology partner bridging business objectives with dependable software engineering.',
      body1:
        'We believe technology is more than a checklist of features—it is your growth infrastructure. Every line of code, data architecture, and user interface is crafted to make operations faster, measurable, and resilient.',
      body2:
        'From growing enterprises to established corporations, our team supports the entire lifecycle—from business workflow mapping to long-term technical maintenance.',
      metrics: [
        { value: '2020', label: 'Founded in BSD City' },
        { value: '04', label: 'Core IT Capabilities' },
        { value: '100%', label: 'Tailored B2B Approach' },
      ],
      pillarsTitle: 'Our Principles',
      pillars: [
        {
          title: 'Scalable Architecture',
          desc: 'Cleanly structured systems engineered to evolve smoothly as your organization expands.',
        },
        {
          title: 'Operations-First',
          desc: 'Solutions tailored around your real team workflows rather than forcing rigid templates.',
        },
        {
          title: 'Long-Term Partnership',
          desc: 'Post-launch support, scheduled maintenance, and responsive engineering assistance.',
        },
        {
          title: 'Security & Reliability',
          desc: 'Built with data security best practices, access controls, and high operational stability.',
        },
      ],
    },
    services: {
      index: '02',
      verticalLabel: '02 / CORE SERVICES',
      title: 'Four Pillars of Technology Solutions.',
      subtitle:
        'We concentrate our engineering expertise on four core software capabilities to deliver consistent, high-impact execution.',
      bestForLabel: 'Best For',
      deliverablesLabel: 'Key Deliverables',
      items: [
        {
          number: '01',
          id: 'web-development',
          tag: 'WEB',
          title: 'Web Development',
          subtitle: 'High-Performance Corporate Sites, Portals & E-Commerce',
          description:
            'Custom web design and engineering built for speed, security, cross-device responsiveness, search engine visibility (SEO), and measurable business conversion.',
          bestFor:
            'Businesses looking to elevate online credibility, launch corporate portals, or build B2B product catalogs.',
          deliverables: [
            'Corporate Profiles & Web Portals',
            'E-Commerce & Product Catalogs',
            'SEO-Ready Architecture & SSL Security',
            'Custom CMS & Performance Tuning',
          ],
        },
        {
          number: '02',
          id: 'mobile-app',
          tag: 'MOBILE',
          title: 'Mobile App Development',
          subtitle: 'Intuitive & Scalable Android and iOS Applications',
          description:
            'Customer-facing and field-operations mobile apps crafted with smooth UX, reliable performance, and real-time synchronization with your backend infrastructure.',
          bestFor:
            'Customer-facing mobile services or field operations teams requiring real-time reporting.',
          deliverables: [
            'Native & Cross-Platform Android / iOS Apps',
            'User-Centric UI/UX Design',
            'Push Notifications & Geolocation',
            'Play Store & App Store Deployment',
          ],
        },
        {
          number: '03',
          id: 'custom-software',
          tag: 'SYSTEM',
          title: 'Custom Software & Information Systems',
          subtitle: 'Digitalizing Internal Workflows & Bespoke Business Apps',
          description:
            'Tailored web-based information systems and custom software engineered specifically around your company’s operational processes to eliminate manual bottlenecks.',
          bestFor:
            'Operations still relying on fragmented spreadsheets, manual tracking, or slow approval workflows.',
          deliverables: [
            'ERP, CRM & Inventory Management Systems',
            'Real-Time Analytics & Executive Dashboards',
            'Automated Multi-Level Approval Flows',
            'Role-Based Access & Audit Logging',
          ],
        },
        {
          number: '04',
          id: 'system-integration',
          tag: 'INTEGRATION',
          title: 'System Integration',
          subtitle: 'Unified API Ecosystems, Infrastructure & Maintenance',
          description:
            'Connecting disparate platforms, databases, third-party services, and hardware/network infrastructure so data flows seamlessly without silos, backed by ongoing maintenance.',
          bestFor:
            'Cross-department applications that remain disconnected and require automated data synchronization.',
          deliverables: [
            'Cross-Platform REST / Webhook API Integration',
            'Data Synchronization & Legacy Migration',
            'Ongoing Maintenance & Health Monitoring',
            'Software & Hardware Infrastructure Integration',
          ],
        },
      ],
    },
    clients: {
      index: '03',
      verticalLabel: '03 / OUR CLIENTS',
      title: 'Trusted by Institutions & Enterprises.',
      subtitle:
        'Government ministries, agribusiness corporations, educational institutions, and associations we have partnered with.',
      pauseLabel: 'Pause',
      playLabel: 'Play',
      items: [
        {
          name: 'Ministry of Forestry of Indonesia',
          sector: 'Government Ministry',
          logo: '/images/clients/kemenhut.png',
          alt: 'Ministry of Forestry of the Republic of Indonesia Logo',
        },
        {
          name: 'PT Astra Agro Lestari Tbk',
          sector: 'Agribusiness Enterprise',
          logo: '/images/clients/astra-agro-lestari.png',
          alt: 'PT Astra Agro Lestari Tbk Logo',
        },
        {
          name: 'Gunung Halimun Salak National Park',
          sector: 'Conservation & Forestry',
          logo: '/images/clients/tnghs.png',
          alt: 'Gunung Halimun Salak National Park Logo',
        },
        {
          name: 'Dispusip Bandung City',
          sector: 'Regional Government',
          logo: '/images/clients/dispusip-bandung.png',
          alt: 'Bandung City Library & Archives Office Logo',
        },
        {
          name: 'Indonesian Traditional Fishermen Assoc.',
          sector: 'Maritime Association',
          logo: '/images/clients/pnti.png',
          alt: 'PNTI Logo',
        },
        {
          name: 'As-Syifa Boarding School',
          sector: 'Education Institution',
          logo: '/images/clients/assyfa.png',
          alt: 'As-Syifa Boarding School Logo',
        },
      ],
    },
    products: {
      index: '04',
      verticalLabel: '04 / NEW PRODUCTS',
      badge: 'NEW PRODUCT • COMPLIANCE MANAGEMENT',
      title: 'Enterprise CMS',
      subtitle: 'Unified Compliance, HSE/ISO & Corporate Audit Management Platform.',
      description:
        'Enterprise CMS empowers organizations to monitor regulatory compliance, manage master documents, schedule HSE inspections (including ISO 45001), and track audit findings and CAPA resolution in one centralized dashboard.',
      imageAlt: 'Enterprise CMS Dashboard — Compliance Overview',
      slides: [
        {
          code: '01',
          label: 'Compliance Overview',
          image: '/images/products/enterprise-cms-dashboard.webp',
          alt: 'Enterprise CMS Dashboard — Compliance Overview',
        },
        {
          code: '02',
          label: 'CAPA & Audit',
          image: '/images/products/enterprise-cms-capa.webp',
          alt: 'Enterprise CMS — Corrective & Preventive Action (CAPA)',
        },
        {
          code: '03',
          label: 'Performance Indicators (KPI)',
          image: '/images/products/enterprise-cms-kpi.webp',
          alt: 'Enterprise CMS — Performance Indicators (KPI)',
        },
      ],
      highlightsLabel: 'Key Highlights',
      highlights: [
        'Real-time monitoring for Compliance Rate, Open Findings & Accident Rate',
        'Compliance Trend analytics & automated Document Expiry tracking',
        'Instant Command Search & AI assistant across all compliance modules',
      ],
      modulesLabel: 'Integrated Module Suite',
      modules: [
        {
          code: '01',
          title: 'Basic & Regulation',
          items: ['Regulation', 'Legal', 'KPI'],
        },
        {
          code: '02',
          title: 'Operations',
          items: ['Master Doc', 'Assessment', 'Mapping', 'Monitoring', 'Training'],
        },
        {
          code: '03',
          title: 'Audit & CAPA',
          items: ['Audit Plan', 'Findings', 'CAPA'],
        },
      ],
      requestDemoCta: 'Request Demo for Enterprise CMS',
      demoNote: 'Schedule a live walkthrough with our team to explore how Enterprise CMS fits your organization.',
    },
    process: {
      index: '05',
      verticalLabel: '05 / WORK PROCESS',
      title: 'A Structured & Transparent Delivery Flow.',
      subtitle:
        'Every engagement follows clear milestones to keep timelines, budget, and engineering quality predictable.',
      steps: [
        {
          number: '01',
          title: 'Discovery & Mapping',
          duration: 'Phase 1',
          description:
            'Aligning on business goals, operational bottlenecks, and realistic technical specifications with your stakeholders.',
        },
        {
          number: '02',
          title: 'Architecture & UI/UX',
          duration: 'Phase 2',
          description:
            'Designing wireframes, user journeys, and secure database/system architecture before writing production code.',
        },
        {
          number: '03',
          title: 'Engineering & QA',
          duration: 'Phase 3',
          description:
            'Iterative development with regular demos, functional testing, performance tuning, and security validation.',
        },
        {
          number: '04',
          title: 'Launch & Support',
          duration: 'Phase 4',
          description:
            'Production deployment, team onboarding, and continuous post-launch maintenance as your needs evolve.',
        },
      ],
    },
    contact: {
      index: '06',
      verticalLabel: '06 / CONTACT US',
      title: 'Ready to Accelerate Your Digital Transformation?',
      subtitle:
        'Share your project requirements or technical challenges. PT Digital Teknologi Multiguna is ready to provide an initial consultation.',
      infoTitle: 'Office Details',
      addressLabel: 'Address',
      addressValue:
        'BSD City, Jl. Komp. BSD Sektor 14, Kec. Serpong, Kota Tangerang Selatan, Banten 15111',
      mapsLink: 'Open in Google Maps',
      phoneLabel: 'Phone',
      phoneValue: '(021) 5316-0529',
      emailLabel: 'Email',
      emailValue: 'info@ilisium.co.id',
      hoursLabel: 'Business Hours',
      hoursValue: 'Monday – Friday, 09:00 – 17:30 WIB',
      formTitle: 'Send a Project Brief',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      companyLabel: 'Company / Organization',
      companyPlaceholder: 'Company name',
      emailInputLabel: 'Business Email',
      emailPlaceholder: 'name@company.com',
      whatsappLabel: 'WhatsApp Number',
      whatsappPlaceholder: '+62 812-3456-7890',
      serviceLabel: 'Required Service',
      serviceOptions: [
        'Web Development',
        'Mobile App Development',
        'Custom Software & Information Systems',
        'System Integration',
      ],
      messageLabel: 'Project Overview',
      messagePlaceholder: 'Briefly describe your goals, key features, or target timeline...',
      submitButton: 'Send Message',
      sendingButton: 'Sending...',
      whatsappButton: 'Chat on WhatsApp',
      downloadPdf: 'Download Company Profile (PDF)',
      formMicroCopy:
        'Initial response within 1×24 business hours • Free initial consultation & NDA-ready confidentiality.',
      formSuccessTitle: 'Message Sent Successfully!',
      formSuccess:
        'Thank you! Your project brief has been sent to the DTM team. We will get back to you shortly.',
      formErrorTitle: 'Failed to Send Message',
      formError:
        'Sorry, we could not send your message right now. Please try again or reach us directly via WhatsApp.',
      closeModal: 'Close',
    },
    footer: {
      tagline: 'Software Engineering & System Integration — BSD City, Indonesia.',
      rights: 'PT Digital Teknologi Multiguna. All rights reserved.',
      backToTop: 'Back to Top',
    },
    errors: {
      notFound: {
        code: '404',
        verticalLabel: 'ERROR 404 / PAGE NOT FOUND',
        title: 'The Page You Requested Could Not Be Found.',
        description:
          'The link may have moved, been renamed, or is no longer available. Please return to the homepage or explore our core services.',
        homeCta: 'Back to Homepage',
        servicesCta: 'Explore Services',
        contactCta: 'Contact DTM Team',
      },
      serverError: {
        code: '500',
        verticalLabel: 'ERROR 500 / SYSTEM ERROR',
        title: 'A Temporary System Issue Occurred.',
        description:
          'We could not complete your request due to a temporary technical issue. Please refresh the page or reach out to our team if the issue persists.',
        homeCta: 'Back to Homepage',
        retryCta: 'Reload Page',
        contactCta: 'Contact DTM Team',
      },
    },
  },
};
