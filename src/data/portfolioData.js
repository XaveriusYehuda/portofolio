const assetUrl = (...segments) =>
  `./portfolio/${segments.map((segment) => encodeURIComponent(segment)).join('/')}`;

export const PROFILE = {
  name: 'Xaverius Yehuda Revaldo Erdi Nugraha',
  shortName: 'Xaverius Yehuda',
  role: {
    id: 'Network Infrastructure Engineer & Full-Stack Developer',
    en: 'Network Infrastructure Engineer & Full-Stack Developer',
  },
  location: 'Semarang, Jawa Tengah, Indonesia',
  phone: '+62 812-2534-4977',
  whatsappUrl: 'https://wa.me/6281225344977',
  email: 'xaveriusyehuda8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/xaveriusyehuda8',
  linkedinDisplay: 'linkedin.com/in/xaveriusyehuda8',
  github: 'https://github.com/XaveriusYehuda',
  githubDisplay: 'github.com/XaveriusYehuda',
  instagram: 'https://www.instagram.com/xyehuda._/',
  instagramDisplay: '@xyehuda._',
  photo: assetUrl('photo profile.jpg'),
  cvPdf: assetUrl('xaverius_yehuda_cv_ats.pdf'),
};

export const UI_COPY = {
  id: {
    nav: {
      overview: 'Ringkasan',
      experience: 'Pengalaman',
      fieldWork: 'Portofolio Lapangan',
      software: 'Web App',
      skills: 'Kompetensi',
      contact: 'Kontak',
      downloadCv: 'Unduh CV',
    },
    hero: {
      badge: 'TELECOMMUNICATIONS ENGINEERING • INFRASTRUCTURE & WEB SYSTEMS',
      headlineLead: 'Membangun Infrastruktur Jaringan Andal & ',
      headlineAccent: 'Sistem Web Terintegrasi',
      summary:
        'Lulusan Teknik Telekomunikasi Politeknik Negeri Semarang (IPK 3.61/4.00) dengan pengalaman operasional pada 1.600+ site ICT, manajemen 150+ KVM VPS, konfigurasi MikroTik/Cisco/Ruijie/UniFi, serta pengembangan aplikasi web full-stack berbasis React, Node.js, dan IoT.',
      ctaPrimary: 'Jelajahi Portofolio',
      ctaSecondary: 'Lihat / Unduh CV (PDF)',
      statSites: '1,600+',
      statSitesLabel: 'Site ICT',
      statSla: '4 Jam',
      statSlaLabel: 'Target SLA',
      statVps: '150+',
      statVpsLabel: 'KVM VPS',
    },
    metrics: [
      { value: 1600, suffix: '+', label: 'Site ICT Ditangani', sub: 'Preventive & Corrective Maintenance' },
      { value: 1500, suffix: '+', label: 'Jam Operasional', sub: 'Stabilitas & Reliabilitas Jaringan' },
      { value: 500, suffix: '+', label: 'Tiket Teknis Selesai', sub: 'MikroTik, Cisco, Ruijie & HP' },
      { value: 150, suffix: '+', label: 'KVM VPS Dikelola', sub: 'Linux & Windows Server Environment' },
    ],
    experience: {
      eyebrow: 'REKAM JEJAK PROFESIONAL',
      title: 'Pengalaman Kerja, Bootcamp & Pendidikan',
      subtitle:
        'Kombinasi pengalaman lapangan berskala enterprise ISP, administrasi server virtualization, dan rekayasa perangkat lunak modern.',
      achievementsTitle: 'Penghargaan & Kepemimpinan',
    },
    fieldWork: {
      eyebrow: 'DOKUMENTASI OPERASIONAL LAPANGAN',
      title: 'Portofolio Infrastruktur Jaringan',
      subtitle:
        'Dokumentasi nyata pekerjaan instalasi, konfigurasi controller, drive test, assessment, survei perencanaan, dan troubleshooting di berbagai instansi serta sektor komersial.',
      allFilter: 'Semua Proyek',
      inspectBtn: 'Inspeksi Detail',
      photosLabel: 'Foto',
      zoomHint: 'Klik kartu untuk membuka galeri detail & perbesar skema',
    },
    software: {
      eyebrow: 'DOKUMENTASI WEB APP & IOT',
      title: 'Portofolio Pengembangan Web App',
      subtitle:
        'Dokumentasi visual aplikasi web produksi meliputi sistem logistik RFQ, platform monitoring IoT real-time, serta integrasi analisis Machine Learning di Linux VPS.',
      inspectBtn: 'Lihat Dokumentasi UI',
      screensLabel: 'Tampilan',
    },
    skills: {
      eyebrow: 'KAPABILITAS TEKNIS',
      title: 'Matriks Kompetensi & Teknologi',
      subtitle:
        'Perangkat jaringan, infrastruktur server, serta teknologi web yang digunakan dalam operasional harian maupun proyek.',
    },
    contact: {
      eyebrow: 'KOLABORASI & PELUANG KARIER',
      title: 'Mari Diskusikan Kebutuhan Infrastruktur atau Sistem Anda',
      subtitle:
        'Terbuka untuk peran Network Engineer, IT Infrastructure, Technical Support Lead, maupun Full-Stack Developer.',
      copyToast: 'Disalin ke clipboard',
      copyHint: 'Klik untuk menyalin',
      directAction: 'Kirim Email',
      cvCardTitle: 'Curriculum Vitae (ATS PDF)',
      cvCardDesc: 'Unduh versi lengkap riwayat karier, sertifikasi TOEIC, dan pencapaian akademik.',
      cvCardBtn: 'Buka Dokumen CV',
    },
    lightbox: {
      fit: 'Sesuaikan Layar',
      actual: 'Perbesar Detail',
      prev: 'Sebelumnya',
      next: 'Berikutnya',
      close: 'Tutup',
    },
    footer: {
      rights: 'Dirancang dengan React.js, Anime.js, Lenis & Vanilla-Tilt.',
    },
  },
  en: {
    nav: {
      overview: 'Overview',
      experience: 'Experience',
      fieldWork: 'Field Portfolio',
      software: 'Web Apps',
      skills: 'Competencies',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    hero: {
      badge: 'TELECOMMUNICATIONS ENGINEERING • INFRASTRUCTURE & WEB SYSTEMS',
      headlineLead: 'Engineering Resilient Networks & ',
      headlineAccent: 'Integrated Web Systems',
      summary:
        'Telecommunications Engineering graduate from Semarang State Polytechnic (GPA 3.61/4.00) with hands-on operations across 1,600+ ICT sites, 150+ KVM VPS environments, MikroTik/Cisco/Ruijie/UniFi deployments, and full-stack React, Node.js, and IoT applications.',
      ctaPrimary: 'Explore Portfolio',
      ctaSecondary: 'View / Download CV (PDF)',
      statSites: '1,600+',
      statSitesLabel: 'ICT Sites',
      statSla: '4 Hours',
      statSlaLabel: 'SLA Target',
      statVps: '150+',
      statVpsLabel: 'KVM VPS',
    },
    metrics: [
      { value: 1600, suffix: '+', label: 'ICT Sites Supported', sub: 'Preventive & Corrective Maintenance' },
      { value: 1500, suffix: '+', label: 'Operational Hours', sub: 'Enterprise Network Reliability' },
      { value: 500, suffix: '+', label: 'Tickets Resolved', sub: 'MikroTik, Cisco, Ruijie & HP' },
      { value: 150, suffix: '+', label: 'KVM VPS Managed', sub: 'Linux & Windows Server Environments' },
    ],
    experience: {
      eyebrow: 'CAREER TRACK RECORD',
      title: 'Work Experience, Bootcamp & Education',
      subtitle:
        'Bridging field-scale ISP infrastructure operations, server virtualization, and full-stack software engineering.',
      achievementsTitle: 'Honors & Leadership',
    },
    fieldWork: {
      eyebrow: 'FIELD OPERATIONS ARCHIVE',
      title: 'Network Infrastructure Portfolio',
      subtitle:
        'Real-world documentation spanning fiber optic & LAN installations, cloud controller setups, RF drive testing, network assessments, topology surveys, and SLA troubleshooting.',
      allFilter: 'All Projects',
      inspectBtn: 'Inspect Case',
      photosLabel: 'Photos',
      zoomHint: 'Select any card to inspect multi-angle photos & high-res schematics',
    },
    software: {
      eyebrow: 'WEB APP & IOT DOCUMENTATION',
      title: 'Web Application Portfolio',
      subtitle:
        'Visual documentation of production web systems covering RFQ enterprise logistics, real-time MQTT IoT telemetry, and SSL-secured Machine Learning integrations.',
      inspectBtn: 'Inspect UI Gallery',
      screensLabel: 'Screens',
    },
    skills: {
      eyebrow: 'TECHNICAL CAPABILITIES',
      title: 'Competency & Technology Matrix',
      subtitle:
        'Hardware platforms, network protocols, server virtualization, and application frameworks applied across production systems.',
    },
    contact: {
      eyebrow: 'OPPORTUNITIES & COLLABORATION',
      title: 'Ready to Support Your Infrastructure or Engineering Team',
      subtitle:
        'Available for Network Operations, IT Infrastructure Engineering, Technical Support, and Full-Stack Web Development roles.',
      copyToast: 'Copied to clipboard',
      copyHint: 'Click to copy',
      directAction: 'Send Email',
      cvCardTitle: 'Curriculum Vitae (ATS PDF)',
      cvCardDesc: 'Download complete career history, TOEIC score, and academic honors.',
      cvCardBtn: 'Open CV Document',
    },
    lightbox: {
      fit: 'Fit Screen',
      actual: 'Zoom Detail',
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
    },
    footer: {
      rights: 'Built with React.js, Anime.js, Lenis & Vanilla-Tilt.',
    },
  },
};

export const EXPERIENCES = [
  {
    id: 'nexa',
    period: 'Sept 2025 – July 2026',
    role: 'Technical Support Staff',
    org: 'PT Internet Mulia Untuk Negeri (NEXA)',
    type: { id: 'Pengalaman Kerja', en: 'Work Experience' },
    highlight: '1,600+ ICT Sites • 4h SLA • 500+ Tickets',
    points: {
      id: [
        'Menjaga konektivitas LAN/WAN, Fiber Optic (FO), dan komunikasi TCP/IP pada 1.600+ site ICT selama 1.500+ jam operasional.',
        'Memimpin tim vendor 3–6 personel saat instalasi Fiber Optic dan deployment infrastruktur sesuai standar mutu serta regulasi HSE.',
        'Konfigurasi, monitoring, dan troubleshooting perangkat MikroTik, Cisco, Ruijie, serta HP pada 500+ tiket teknis.',
        'Menyelesaikan gangguan PPPoE, VPN, TCP/IP, DHCP, DNS, NAT, dan VLAN dengan menjaga Service Level Agreement (SLA) 4 jam.',
        'Melakukan Quality Control (QC) instalasi dan mengelola distribusi material gudang untuk 8–10 proyek instalasi per minggu.',
      ],
      en: [
        'Maintained LAN/WAN, Fiber Optic (FO), and TCP/IP reliability across 1,600+ ICT sites totaling 1,500+ operational hours.',
        'Led teams of 3–6 vendor personnel during Fiber Optic deployment and maintenance in compliance with QA and HSE standards.',
        'Configured, monitored, and troubleshot MikroTik, Cisco, Ruijie, and HP devices across 500+ support tickets.',
        'Resolved PPPoE, VPN, TCP/IP, DHCP, DNS, NAT, and VLAN incidents within a strict 4-hour Service Level Agreement (SLA).',
        'Conducted independent and joint QC inspections and managed warehouse material issuance for 8–10 weekly installation projects.',
      ],
    },
  },
  {
    id: 'xcode',
    period: 'Aug 2024 – Jan 2025',
    role: 'IT Support Staff & Internal Web Developer',
    org: 'PT Teknologi Server Indonesia (XCODE)',
    type: { id: 'Magang / Kerja Teknis', en: 'IT Support & Systems' },
    highlight: '150+ KVM VPS • VLAN & Firewall • ERP Web',
    points: {
      id: [
        'Mengonfigurasi LAN/WAN berbasis VLAN, manajemen kebijakan firewall, serta troubleshooting TCP/IP, DHCP, DNS, dan NAT.',
        'Mengelola dan mengoptimalkan 150+ KVM Virtual Private Servers (VPS) pada lingkungan Linux & Windows Server.',
        'Merancang, mengembangkan, dan men-deploy aplikasi web internal pada server lokal & KVM VPS dengan database MySQL dan RESTful API untuk alur kerja ERP.',
      ],
      en: [
        'Configured VLANs, firewall policies, and diagnosed TCP/IP, DHCP, DNS, and NAT issues for reliable corporate operations.',
        'Administered and optimized 150+ KVM-based Virtual Private Servers across Linux and Windows Server environments.',
        'Built and deployed internal enterprise web apps on local servers & KVM VPS integrating MySQL and RESTful APIs.',
      ],
    },
  },
  {
    id: 'dicoding',
    period: 'Feb 2025 – Jul 2025',
    role: 'Fullstack Web Development Bootcamp',
    org: 'Coding Camp 2025 by DBS Foundation × Dicoding Indonesia',
    type: { id: 'Bootcamp Intensif', en: 'Intensive Bootcamp' },
    highlight: 'PWA • Node.js Auth • GeoJSON & Leaflet',
    points: {
      id: [
        'Mengembangkan Progressive Web Applications (PWA) dengan arsitektur front-end modern.',
        'Membangun layanan back-end Node.js dengan mekanisme autentikasi & otorisasi standar industri serta GeoJSON API (OpenStreetMap & Leaflet).',
      ],
      en: [
        'Engineered Progressive Web Applications (PWA) using modern responsive front-end patterns.',
        'Built Node.js back-end services with industry-standard auth architecture and OpenStreetMap/Leaflet GeoJSON APIs.',
      ],
    },
  },
  {
    id: 'polines',
    period: 'Sep 2022 – Sep 2025',
    role: 'Telecommunications Engineering (IPK 3.61 / 4.00)',
    org: 'Politeknik Negeri Semarang',
    type: { id: 'Pendidikan Tinggi', en: 'Higher Education' },
    highlight: 'GPA 3.61/4.00 • TOEIC 640',
    points: {
      id: [
        'Fokus studi: sistem jaringan telekomunikasi, frekuensi radio (RF), pengembangan web & basis data, serta Internet of Things (IoT).',
        'Sertifikasi resmi TOEIC dengan skor 640 (345 Listening, 295 Reading).',
      ],
      en: [
        'Focus areas: network systems, radio frequency (RF), web & database engineering, and Internet of Things (IoT).',
        'Achieved official TOEIC score of 640 (345 Listening, 295 Reading).',
      ],
    },
  },
];

export const ACHIEVEMENTS = [
  {
    year: 'Jun 2025',
    badge: 'GOLD MEDAL',
    title: 'Indonesia International Invention Expo (IIIEX) 2025',
    detail: {
      id: 'Meraih Medali Emas kategori Physics and Engineering sebagai delegasi terpilih Politeknik Negeri Semarang.',
      en: 'Won Gold Medal in Physics & Engineering category as a selected and funded Polines delegate.',
    },
  },
  {
    year: 'May 2025',
    badge: 'RESEARCH GRANT',
    title: 'Competitive Applied Research Funding (Kemendikbudristek)',
    detail: {
      id: 'Menerima pendanaan Penelitian Terapan Kompetitif Dosen & Mahasiswa dari Kementerian Riset dan Teknologi.',
      en: 'Awarded Competitive Applied Research grant for Lecturers and Students by the Ministry of Research and Technology.',
    },
  },
  {
    year: 'Nov 2024',
    badge: '3RD PLACE',
    title: 'National Essay Competition FKMPI (Jateng & DIY)',
    detail: {
      id: 'Juara 3 Lomba Esai Nasional Forum Komunikasi Mahasiswa Politeknik se-Indonesia bidang Teknologi Informasi.',
      en: '3rd Place in the National IT Essay Competition held by FKMPI (Central Java & Yogyakarta Region).',
    },
  },
  {
    year: '2023 – 2024',
    badge: 'LEADERSHIP',
    title: 'Head of Investment Education — KSPM POLINES',
    detail: {
      id: 'Memimpin 15 program kerja edukasi pasar modal serta mengoordinasikan seminar nasional bersama IDX, KSEI, KPEI, dan SIPF (250+ peserta).',
      en: 'Directed 15 division programs and co-organized national capital market events with IDX, KSEI, KPEI, and SIPF (250+ attendees).',
    },
  },
];

export const FIELD_CATEGORIES = [
  { id: 'all', label: { id: 'Semua Proyek', en: 'All Projects' } },
  { id: 'Instalasi', label: { id: 'Instalasi', en: 'Installation' } },
  { id: 'Konfigurasi', label: { id: 'Konfigurasi', en: 'Configuration' } },
  { id: 'Monitoring Drive Test', label: { id: 'Monitoring Drive Test', en: 'Drive Test & RF' } },
  { id: 'Network Assessment', label: { id: 'Network Assessment', en: 'Assessment & QC' } },
  { id: 'Survey', label: { id: 'Survey & Desain', en: 'Survey & BOQ' } },
  { id: 'Troubleshoot', label: { id: 'Troubleshoot', en: 'Troubleshoot' } },
];

export const FIELD_PROJECTS = [
  {
    id: 'inst-bkud',
    category: 'Instalasi',
    title: 'BKUD Kabupaten Semarang',
    tag: 'Enterprise LAN & Rack Deployment',
    summary: {
      id: 'Instalasi infrastruktur jaringan, penataan perangkat switch distribusi/akses, dan terminasi koneksi gedung pemerintahan BKUD Kab. Semarang.',
      en: 'Enterprise LAN deployment, distribution/access switch racking, and structured cabling termination for BKUD Kab. Semarang.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'BKUD Kab.Semarang - Instalasi.jpg'), caption: 'Instalasi Perangkat Jaringan — BKUD Kab. Semarang' },
    ],
  },
  {
    id: 'inst-bri',
    category: 'Instalasi',
    title: 'BRI Kanwil Audit',
    tag: 'Banking Infrastructure Setup',
    summary: {
      id: 'Instalasi dan integrasi titik jaringan ruang audit BRI Kanwil dengan standar keandalan koneksi perbankan.',
      en: 'Network point installation and infrastructure integration for BRI Regional Audit office.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'BRI Kanwil Audit - Instalasi.jpg'), caption: 'Instalasi Ruang Audit — BRI Kanwil' },
    ],
  },
  {
    id: 'inst-uptown',
    category: 'Instalasi',
    title: 'Uptown Mall — Instalasi PTP FO',
    tag: 'Point-to-Point Fiber Optic',
    summary: {
      id: 'Instalasi jalur Fiber Optic Point-to-Point (PTP FO) berkecepatan tinggi untuk konektivitas backbone area komersial Uptown Mall.',
      en: 'Point-to-Point Fiber Optic (PTP FO) backbone installation for Uptown Mall commercial operations.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Uptown Mall - Instalasi PTP FO.jpg'), caption: 'Instalasi Link PTP Fiber Optic — Uptown Mall' },
    ],
  },
  {
    id: 'inst-muladi',
    category: 'Instalasi',
    title: 'Event Muladi Dome',
    tag: 'High-Density Event Wi-Fi',
    summary: {
      id: 'Deployment infrastruktur jaringan event berkapasitas tinggi pada venue Muladi Dome untuk mendukung konektivitas peserta dan panitia.',
      en: 'High-density event network deployment and wireless coverage provisioning at Muladi Dome.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Event Muladi Dome A.jpg'), caption: 'Setup Infrastruktur Event Muladi Dome (1/3)' },
      { src: assetUrl('Instalasi', 'Event Muladi Dome B.jpg'), caption: 'Penempatan Perangkat Jaringan Muladi Dome (2/3)' },
      { src: assetUrl('Instalasi', 'Event Muladi Dome C.jpg'), caption: 'Verifikasi Operasional Venue Muladi Dome (3/3)' },
    ],
  },
  {
    id: 'inst-queencity',
    category: 'Instalasi',
    title: 'Queen City Mall — Preventive Maintenance ODP',
    tag: 'Fiber Optic ODP Maintenance',
    summary: {
      id: 'Pemeliharaan preventif Optical Distribution Point (ODP), pengecekan redaman optik, dan perapihan core FO di Queen City Mall.',
      en: 'Preventive maintenance of Optical Distribution Points (ODP), optical power verification, and fiber patch management at Queen City Mall.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Queen City Mall - Preventive Maintenance ODP A.jpg'), caption: 'Inspeksi ODP Fiber Optic — Queen City Mall (A)' },
      { src: assetUrl('Instalasi', 'Queen City Mall - Preventive Maintenance ODP B.jpg'), caption: 'Pengecekan Redaman & Core ODP (B)' },
      { src: assetUrl('Instalasi', 'Queen City Mall - Preventive Maintenance ODP C.jpg'), caption: 'Perapihan Terminal ODP (C)' },
    ],
  },
  {
    id: 'inst-khas',
    category: 'Instalasi',
    title: 'Hotel KHAS — Instalasi STB Hospitality',
    tag: 'IPTV / STB Deployment',
    summary: {
      id: 'Instalasi dan aktivasi perangkat Set-Top Box (STB) layanan hiburan kamar hotel berbasis jaringan IP pada Hotel KHAS.',
      en: 'Deployment and provisioning of IP-based Set-Top Box (STB) hospitality endpoints across Hotel KHAS rooms.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Hotel KHAS - Instalasi STB A.jpg'), caption: 'Instalasi Unit STB — Hotel KHAS (A)' },
      { src: assetUrl('Instalasi', 'Hotel KHAS - Instalasi STB B.jpg'), caption: 'Integrasi Koneksi & Pengujian Layar (B)' },
      { src: assetUrl('Instalasi', 'Hotel KHAS - Instalasi STB C.jpg'), caption: 'Verifikasi Layanan IPTV/STB Kamar (C)' },
    ],
  },
  {
    id: 'inst-fave',
    category: 'Instalasi',
    title: 'Fave Hotel — IPCam CCTV & NVR',
    tag: 'IP Surveillance Network',
    summary: {
      id: 'Pemasangan kamera IPCam CCTV berbasis PoE serta integrasi perekaman NVR terpusat pada jaringan lokal Fave Hotel.',
      en: 'PoE IP Camera surveillance installation and centralized NVR integration at Fave Hotel.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Fave Hotel - Instalasi IPCam CCTV dan NVR.jpg'), caption: 'Instalasi IPCam CCTV & NVR — Fave Hotel' },
    ],
  },
  {
    id: 'inst-quest',
    category: 'Instalasi',
    title: 'Quest Hotel — Instalasi Jaringan',
    tag: 'Hospitality Infrastructure',
    summary: {
      id: 'Instalasi perangkat akses jaringan dan penguatan cakupan Wi-Fi area operasional di Quest Hotel.',
      en: 'Network access hardware installation and wireless infrastructure deployment at Quest Hotel.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Quest Hotel - Instalasi.jpg'), caption: 'Instalasi Perangkat Jaringan — Quest Hotel' },
    ],
  },
  {
    id: 'inst-yski',
    category: 'Instalasi',
    title: 'SMA YSKI — Instalasi & Monitoring',
    tag: 'Campus Network & Telemetry',
    summary: {
      id: 'Instalasi infrastruktur jaringan sekolah SMA YSKI dilengkapi dashboard pemantauan kesehatan perangkat secara real-time.',
      en: 'Campus LAN/WLAN deployment at SMA YSKI paired with live device telemetry and uptime monitoring.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'SMA YSKI - Instalasi.jpg'), caption: 'Dokumentasi Instalasi Lapangan — SMA YSKI' },
      { src: assetUrl('Instalasi', 'SMA YSKI - Monitoring.png'), caption: 'Dashboard Monitoring Performa Jaringan — SMA YSKI' },
    ],
  },
  {
    id: 'inst-kominfo',
    category: 'Instalasi',
    title: 'Kominfo Provinsi — Preventive Maintenance',
    tag: 'Government Infrastructure',
    summary: {
      id: 'Pelaksanaan preventive maintenance perangkat jaringan dan pengecekan konektivitas di lingkungan Dinas Kominfo Provinsi.',
      en: 'Scheduled preventive maintenance and hardware health checks at Kominfo Provinsi.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Kominfo Provinsi - Preventive Maintenance.jpg'), caption: 'Preventive Maintenance — Kominfo Provinsi' },
    ],
  },
  {
    id: 'inst-putrawarna',
    category: 'Instalasi',
    title: 'PT Putra Warna Utama — Konfigurasi',
    tag: 'Router & Firewall Policy',
    summary: {
      id: 'Konfigurasi routing, manajemen bandwidth, dan segmentasi jaringan perusahaan di PT Putra Warna Utama.',
      en: 'Enterprise router configuration, bandwidth shaping, and network segmentation for PT Putra Warna Utama.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'PT Putra Warna Utama - Konfigurasi.png'), caption: 'Konfigurasi Sistem Jaringan — PT Putra Warna Utama' },
    ],
  },
  {
    id: 'inst-littlegossip',
    category: 'Instalasi',
    title: 'Cafe Little Gossip — Instalasi Wi-Fi',
    tag: 'Commercial Hotspot Setup',
    summary: {
      id: 'Instalasi akses point dan penataan kabel jaringan untuk layanan Wi-Fi pelanggan serta POS kasir.',
      en: 'Access point installation and structured cabling for commercial guest Wi-Fi and POS reliability.',
    },
    photos: [
      { src: assetUrl('Instalasi', 'Cafe Little Gossip - Instalasi.jpg'), caption: 'Instalasi Akses Point — Cafe Little Gossip' },
    ],
  },
  {
    id: 'cfg-ruijie',
    category: 'Konfigurasi',
    title: 'Ruijie Cloud Controller Management',
    tag: 'Multi-Site SDN / Cloud AP & Switch',
    summary: {
      id: 'Provisioning terpusat 28+ perangkat (Switch NBS3100/ES224GC & AP RAP2200) via Ruijie Cloud Controller untuk BKUD Kabupaten Semarang dengan status tersinkronisasi.',
      en: 'Centralized provisioning of 28+ managed switches (NBS3100/ES224GC) and RAP2200 access points via Ruijie Cloud Controller with real-time sync verification.',
    },
    photos: [
      { src: assetUrl('Konfigurasi', 'Ruijie Controller.png'), caption: 'Ruijie Cloud Controller — 28 Device Synced (BKUD Kab. Semarang)' },
    ],
  },
  {
    id: 'cfg-unifi',
    category: 'Konfigurasi',
    title: 'Ubiquiti UniFi Controller Administration',
    tag: 'Enterprise WLAN Controller',
    summary: {
      id: 'Manajemen SSID, VLAN tagging, channel optimization, dan pemantauan klien aktif menggunakan Ubiquiti UniFi Network Controller.',
      en: 'Enterprise WLAN provisioning, SSID/VLAN mapping, channel planning, and client health monitoring via UniFi Controller.',
    },
    photos: [
      { src: assetUrl('Konfigurasi', 'Unifi Controller.png'), caption: 'UniFi Network Controller — Manajemen AP & Klien Terpusat' },
    ],
  },
  {
    id: 'dt-usm',
    category: 'Monitoring Drive Test',
    title: 'Kampus USM — Monitoring Drive Test',
    tag: 'RF Coverage & Mobility Test',
    summary: {
      id: 'Pengujian lapangan kualitas sinyal nirkabel/seluler di area Kampus Universitas Semarang (USM) guna memetakan kekuatan RSSI, throughput, dan QoS.',
      en: 'On-site wireless/cellular drive test across Universitas Semarang (USM) campus to map RSSI coverage, throughput, and QoS.',
    },
    photos: [
      { src: assetUrl('Monitoring Drive Test', 'Kampus USM - Monitoring Drive Test A.jpg'), caption: 'Pengukuran Lapangan Drive Test — Kampus USM (A)' },
      { src: assetUrl('Monitoring Drive Test', 'Kampus USM - Monitoring Drive Test B.jpg'), caption: 'Pengambilan Sampel Sinyal Area Kampus (B)' },
      { src: assetUrl('Monitoring Drive Test', 'Kampus USM - Monitoring Drive Test C.jpg'), caption: 'Logging Parameter RF & Roaming (C)' },
    ],
  },
  {
    id: 'dt-analytics',
    category: 'Monitoring Drive Test',
    title: 'Analisis Data Drive Test, Throughput & QoS/RSSI',
    tag: 'RF Telemetry & SLA Reporting',
    summary: {
      id: 'Pengolahan log data drive test menjadi laporan visual throughput link, distribusi RSSI, dan metrik Quality of Service untuk evaluasi optimasi jaringan.',
      en: 'Post-processing drive test logs into structured Link Throughput, RSSI distribution, and Quality of Service (QoS) evaluation datasets.',
    },
    photos: [
      { src: assetUrl('Monitoring Drive Test', 'Drive Test Data.png'), caption: 'Dataset Hasil Pengukuran Drive Test' },
      { src: assetUrl('Monitoring Drive Test', 'Link Throughput Data.png'), caption: 'Analisis Link Throughput Data' },
      { src: assetUrl('Monitoring Drive Test', 'QOS & RSSI Data.png'), caption: 'Evaluasi Parameter QoS & RSSI' },
    ],
  },
  {
    id: 'na-balai',
    category: 'Network Assessment',
    title: 'Audit Infrastruktur & Topologi — Balai Penataan Bangunan Jateng',
    tag: 'Full LAN/WLAN Assessment & QC',
    summary: {
      id: 'Asesmen menyeluruh infrastruktur jaringan eksisting meliputi pemetaan topologi multi-lantai, pendataan inventaris perangkat, serta uji Quality Control (QC) LAN dan WLAN.',
      en: 'Comprehensive existing network audit including topology mapping, hardware inventory logging, and structured QC testing for both LAN and WLAN.',
    },
    photos: [
      { src: assetUrl('Network Assessment', 'Topologi.png'), caption: 'Pemetaan Topologi Eksisting — Balai Penataan Bangunan Jateng' },
      { src: assetUrl('Network Assessment', 'Pendataan inventory.png'), caption: 'Pendataan Inventory Perangkat Jaringan' },
      { src: assetUrl('Network Assessment', 'QC LAN.png'), caption: 'Hasil Pengujian Quality Control (QC) LAN' },
      { src: assetUrl('Network Assessment', 'QC WLAN.png'), caption: 'Hasil Pengujian Quality Control (QC) WLAN' },
    ],
  },
  {
    id: 'srv-beacukai',
    category: 'Survey',
    title: 'Survey & Desain Topologi — Bea Cukai Jateng DIY',
    tag: '6-Floor LAN/AP Architecture & BOQ/RAB',
    summary: {
      id: 'Perancangan arsitektur jaringan multi-lantai (Basement – Lantai 6) untuk proyek Bea Cukai Jateng DIY lengkap dengan skema topologi, denah penempatan AP, Bill of Quantity (BOQ), dan Rencana Anggaran Biaya (RAB).',
      en: 'Multi-floor network architecture design (Basement – Floor 6) for Bea Cukai Jateng DIY covering topology schematic, floor plan mapping, BOQ, and RAB.',
    },
    photos: [
      { src: assetUrl('Survey', 'BEA CUKAI JATENG DIY-Skema 1 LAN_AP.png'), caption: 'Skema Topologi LAN & Access Point (Basement – Lantai 6)' },
      { src: assetUrl('Survey', 'Denah Topologi.png'), caption: 'Denah Penempatan Titik Perangkat & Jalur Kabel' },
      { src: assetUrl('Survey', 'BOQ.png'), caption: 'Bill of Quantity (BOQ) Kebutuhan Material Proyek' },
      { src: assetUrl('Survey', 'RAB.png'), caption: 'Rencana Anggaran Biaya (RAB) Implementasi' },
    ],
  },
  {
    id: 'trb-backbone',
    category: 'Troubleshoot',
    title: 'Backbone Distribusi — Troubleshoot 24 Core FO',
    tag: 'Fiber Core Splicing & OTDR',
    summary: {
      id: 'Penanganan gangguan jalur backbone Fiber Optic kapasitas 24 Core untuk memulihkan redaman tinggi dan putus core distribusi.',
      en: '24-Core Fiber Optic backbone distribution fault isolation and core restoration to recover link attenuation.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Backbone Distribusi - Troubleshoot 24C FO A.jpg'), caption: 'Penelusuran Gangguan Backbone 24C FO (A)' },
      { src: assetUrl('Troubleshoot', 'Backbone Distribusi - Troubleshoot 24C FO B.jpg'), caption: 'Penanganan & Pemulihan Core FO 24C (B)' },
    ],
  },
  {
    id: 'trb-cimory',
    category: 'Troubleshoot',
    title: 'PT Cimory Bawen — Troubleshoot PTP Fiber Optic',
    tag: 'Industrial PTP FO Recovery',
    summary: {
      id: 'Diagnosa dan perbaikan jalur Point-to-Point Fiber Optic di kawasan industri PT Cimory Bawen guna menjaga kontinuitas operasional pabrik.',
      en: 'Point-to-Point Fiber Optic fault diagnosis and link restoration at PT Cimory Bawen.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'PT Cimory Bawen - Troubleshoot PTP FO A.jpg'), caption: 'Pemeriksaan Jalur PTP FO — PT Cimory Bawen (A)' },
      { src: assetUrl('Troubleshoot', 'PT Cimory Bawen - Troubleshoot PTP FO B.jpg'), caption: 'Inspeksi Terminasi & Perangkat Optik (B)' },
      { src: assetUrl('Troubleshoot', 'PT Cimory Bawen - Troubleshoot PTP FO C.jpg'), caption: 'Verifikasi Kestabilan Link Pasca Perbaikan (C)' },
    ],
  },
  {
    id: 'trb-dafam',
    category: 'Troubleshoot',
    title: 'Owner of Hotel Dafam — Troubleshoot LAN & AP',
    tag: 'Executive Residence Network SLA',
    summary: {
      id: 'Penanganan gangguan jaringan lokal LAN dan Access Point multi-titik untuk memastikan koneksi stabil tanpa packet loss.',
      en: 'End-to-end LAN and wireless Access Point troubleshooting to eliminate packet drops and restore full throughput.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Owner of Hotel Dafam - Troubleshoot LAN AP A.jpg'), caption: 'Pengecekan Perangkat LAN/AP (A)' },
      { src: assetUrl('Troubleshoot', 'Owner of Hotel Dafam - Troubleshoot LAN AP B.jpg'), caption: 'Diagnosa Jalur Distribusi & Terminasi (B)' },
      { src: assetUrl('Troubleshoot', 'Owner of Hotel Dafam - Troubleshoot LAN AP C.jpg'), caption: 'Pengujian Konektivitas & Parameter Sinyal (C)' },
      { src: assetUrl('Troubleshoot', 'Owner of Hotel Dafam - Troubleshoot LAN AP D.jpg'), caption: 'Validasi Speedtest & Latency Klien (D)' },
      { src: assetUrl('Troubleshoot', 'Owner of Hotel Dafam - Troubleshoot LAN AP E.jpg'), caption: 'Finalisasi Stabilitas Jaringan (E)' },
    ],
  },
  {
    id: 'trb-tasikagung',
    category: 'Troubleshoot',
    title: 'TPI Tasikagung Rembang — Troubleshoot FO CCTV',
    tag: 'Coastal Fiber Surveillance',
    summary: {
      id: 'Pemulihan jalur Fiber Optic sistem CCTV area Pelabuhan/TPI Tasikagung Rembang termasuk pengecekan media converter dan terminasi optik.',
      en: 'Fiber Optic CCTV network troubleshooting across TPI Tasikagung Rembang port area, restoring camera feeds and optical links.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'TPI Tasikagung Rembang - Troubleshoot FO CCTV A.jpg'), caption: 'Inspeksi Titik FO CCTV — TPI Tasikagung (A)' },
      { src: assetUrl('Troubleshoot', 'TPI Tasikagung Rembang - Troubleshoot FO CCTV B.jpg'), caption: 'Pengecekan Panel & Media Converter (B)' },
      { src: assetUrl('Troubleshoot', 'TPI Tasikagung Rembang - Troubleshoot FO CCTV C.jpg'), caption: 'Pengujian Jalur Kabel Optik Lapangan (C)' },
      { src: assetUrl('Troubleshoot', 'TPI Tasikagung Rembang - Troubleshoot FO CCTV D.jpg'), caption: 'Perbaikan Koneksi Node CCTV (D)' },
      { src: assetUrl('Troubleshoot', 'TPI Tasikagung Rembang - Troubleshoot FO CCTV E.jpg'), caption: 'Monitoring Feed CCTV Aktif (E)' },
    ],
  },
  {
    id: 'trb-bts',
    category: 'Troubleshoot',
    title: 'BTS — Troubleshoot Radio Link',
    tag: 'Tower / Base Station Link',
    summary: {
      id: 'Penanganan gangguan link pada infrastruktur Base Transceiver Station (BTS) dan validasi kualitas transmisi tower.',
      en: 'Base Transceiver Station (BTS) link troubleshooting and radio transmission recovery.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'BTS - Troubleshoot Link A.jpg'), caption: 'Pemeriksaan Perangkat Link BTS (A)' },
      { src: assetUrl('Troubleshoot', 'BTS - Troubleshoot Link B.jpg'), caption: 'Kalibrasi & Pemulihan Link BTS (B)' },
    ],
  },
  {
    id: 'trb-ceqiu',
    category: 'Troubleshoot',
    title: 'Ceqiu Pool Billiard — Troubleshoot Jaringan Lokal',
    tag: 'Local Switching & Topology Fix',
    summary: {
      id: 'Perbaikan looping/bottleneck pada jaringan lokal area komersial, penataan ulang port switch, dan pengujian stabilitas koneksi.',
      en: 'Local LAN bottleneck isolation, switch port re-mapping, and connectivity validation at Ceqiu Pool Billiard.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Ceqiu Pool Billard - Troubleshoot jaringan lokal A.jpg'), caption: 'Analisa Trafik & Topology Lokal (A)' },
      { src: assetUrl('Troubleshoot', 'Ceqiu Pool Billard - Troubleshoot jaringan lokal D.jpg'), caption: 'Penataan Ulang Koneksi Switch (D)' },
      { src: assetUrl('Troubleshoot', 'Ceqiu Pool Billard - Troubleshoot jaringan lokal E.jpg'), caption: 'Verifikasi Performa Jaringan (E)' },
    ],
  },
  {
    id: 'trb-pantes',
    category: 'Troubleshoot',
    title: 'Toko Besi Pantes — Troubleshoot PTP Wireless',
    tag: 'Wireless Bridge Alignment',
    summary: {
      id: 'Re-alignment dan diagnosa perangkat Point-to-Point (PTP) Wireless Bridge untuk memulihkan koneksi antar cabang/gudang.',
      en: 'Point-to-Point Wireless Bridge diagnostics and antenna alignment to restore inter-branch connectivity.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Toko Besi Pantes - Troubleshoot PTP Wireless A.jpg'), caption: 'Pemeriksaan Unit Radio PTP Wireless (A)' },
      { src: assetUrl('Troubleshoot', 'Toko Besi Pantes - Troubleshoot PTP Wireless B.jpg'), caption: 'Re-alignment & Pengujian Sinyal PTP (B)' },
    ],
  },
  {
    id: 'trb-quest-ap',
    category: 'Troubleshoot',
    title: 'Quest Hotel — Troubleshoot AP Outdoor',
    tag: 'Outdoor Access Point Recovery',
    summary: {
      id: 'Penanganan gangguan konektivitas Access Point Outdoor serta pemeriksaan integritas kabel dan suplai PoE.',
      en: 'Outdoor Access Point fault isolation, PoE integrity verification, and coverage restoration at Quest Hotel.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Quest Hotel - Troubleshoot AP Outdoor.jpg'), caption: 'Troubleshoot AP Outdoor — Quest Hotel' },
    ],
  },
  {
    id: 'trb-utp',
    category: 'Troubleshoot',
    title: 'Terminasi & Penyambungan Kabel UTP',
    tag: 'Structured Cabling Standards',
    summary: {
      id: 'Proses penyambungan dan terminasi ulang kabel UTP sesuai standar EIA/TIA untuk menghilangkan intermittency koneksi fisik.',
      en: 'Precision UTP cable termination and re-splicing following EIA/TIA standards to eliminate physical layer drops.',
    },
    photos: [
      { src: assetUrl('Troubleshoot', 'Proses penyambungan kabel UTP.jpg'), caption: 'Proses Penyambungan & Pengujian Kabel UTP' },
    ],
  },
];

export const SOFTWARE_PROJECTS = [
  {
    id: 'asa-logistic',
    period: 'Apr – Jun 2026',
    client: 'PT Ardana Sejahtera Abadi (asalogistic.co.id)',
    title: 'ASA Logistic — RFQ Management Information System',
    tag: 'Enterprise Freight & RFQ Platform',
    category: { id: 'Web App Enterprise', en: 'Enterprise Web App' },
    summary: {
      id: 'Sistem informasi logistik ekspor-impor berbasis React.js dan MySQL untuk pengajuan Request for Quotation (RFQ), portal klien, dashboard officer, serta manajemen dokumen penawaran PDF.',
      en: 'End-to-end freight forwarding web system built with React.js and MySQL covering RFQ submission, client portal, officer workflow dashboard, and PDF quotation management.',
    },
    stack: ['React.js', 'MySQL', 'REST API', 'Client & Officer Portal'],
    impact: {
      id: 'Memangkas waktu pemrosesan penawaran harga antara pelanggan ekspor dan officer internal.',
      en: 'Streamlined quotation workflow between international freight clients and internal officers.',
    },
    photos: [
      { src: assetUrl('Web App - ASA Logistic', 'Hero Section.png'), caption: 'ASA Logistic — Landing Page & Hero Section (asalogistic.co.id)' },
      { src: assetUrl('Web App - ASA Logistic', 'Login Page.png'), caption: 'ASA Logistic — Portal Autentikasi Pengguna' },
      { src: assetUrl('Web App - ASA Logistic', 'Client Dashboard.png'), caption: 'ASA Logistic — Client Dashboard & Unduh Quotasi Resmi (PDF)' },
      { src: assetUrl('Web App - ASA Logistic', 'Officer Dashboard.png'), caption: 'ASA Logistic — Officer Request Tracking (Incoming / Ongoing / Completed)' },
      { src: assetUrl('Web App - ASA Logistic', 'Officer Worksheet.png'), caption: 'ASA Logistic — Officer Worksheet & Upload Quotation PDF' },
    ],
  },
  {
    id: 'andzuru-monitor',
    period: 'Mar – May 2025',
    client: 'chili-monitor.andzuru.space',
    title: 'An-Dzuru Monitor — Smart IoT Telemetry',
    tag: 'Real-Time MQTT Soil & Irrigation Control',
    category: { id: 'Web App IoT', en: 'IoT Web Platform' },
    summary: {
      id: 'Platform pemantauan dan kontrol kualitas tanah (kelembaban & pH) secara real-time dengan grafik historis, timer irigasi otomatis, MQTT broker, dan Nginx Reverse Proxy pada Linux VPS.',
      en: 'Real-time IoT soil moisture and pH monitoring & automated irrigation control platform powered by MQTT, historical telemetry charts, and Nginx Reverse Proxy on Linux VPS.',
    },
    stack: ['MQTT', 'Linux VPS', 'Nginx Reverse Proxy', 'TCP/IP', 'IoT Charts'],
    impact: {
      id: 'Komunikasi sensor lapangan dan kontrol penyiraman berjalan stabil dengan latensi rendah.',
      en: 'Low-latency sensor telemetry and remote watering automation deployed securely on VPS.',
    },
    photos: [
      { src: assetUrl('Web App - Andzuru Monitor', 'Hero Section.jpg'), caption: 'An-Dzuru Monitor — Hero & Ringkasan Sistem IoT' },
      { src: assetUrl('Web App - Andzuru Monitor', 'Main Section.jpg'), caption: 'An-Dzuru Monitor — Dashboard Telemetry Soil Moisture, Soil pH & Kontrol Flush' },
      { src: assetUrl('Web App - Andzuru Monitor', 'Footer.jpg'), caption: 'An-Dzuru Monitor — Tampilan Footer & Informasi Proyek' },
    ],
  },
  {
    id: 'skinthesia',
    period: 'May – Jun 2025',
    client: 'skinthesia.vercel.app',
    title: 'Skinthesia — AI Skincare Match Web App',
    tag: 'Machine Learning Web Integration',
    category: { id: 'Web App AI / ML', en: 'AI / ML Web App' },
    summary: {
      id: 'Aplikasi web responsif untuk analisis kebutuhan perawatan wajah berbasis AI/Machine Learning, lengkap dengan katalog produk rekomendasi serta integrasi Express.js & SSL/TLS.',
      en: 'Responsive AI-powered facial skincare analysis web application with curated product recommendations, Express.js API integration, and SSL/TLS security.',
    },
    stack: ['Responsive Web UI', 'Express.js', 'ML Inference API', 'SSL/TLS', 'Linux VPS'],
    impact: {
      id: 'Menghubungkan antarmuka pengguna modern dengan model analisis kulit secara aman.',
      en: 'Bridged clean modern UI with encrypted Machine Learning inference APIs.',
    },
    photos: [
      { src: assetUrl('Web App - Skinthesia', 'Hero Section.jpg'), caption: 'Skinthesia — Hero Section & Skin Analysis Entry' },
      { src: assetUrl('Web App - Skinthesia', 'Product Section.jpg'), caption: 'Skinthesia — Katalog Produk Rekomendasi Perawatan Kulit' },
    ],
  },
];

export const COMPETENCY_GROUPS = [
  {
    id: 'network',
    title: { id: 'Network & Fiber Infrastructure', en: 'Network & Fiber Infrastructure' },
    items: [
      'MikroTik RouterOS',
      'Cisco IOS / Switch',
      'Ruijie Cloud & Switch',
      'Ubiquiti UniFi',
      'Fiber Optic (PTP / ODP / 24C)',
      'PPPoE, VPN, VLAN, NAT',
      'TCP/IP, DHCP, DNS',
      'RF Drive Test & QoS/RSSI',
    ],
  },
  {
    id: 'server',
    title: { id: 'Server & Virtualization', en: 'Server & Virtualization' },
    items: [
      'Linux Server Admin',
      'Windows Server Admin',
      'KVM Virtualization (150+ VPS)',
      'Nginx Reverse Proxy',
      'SSL/TLS Hardening',
      'Firewall & Policy Rules',
      'NOC Monitoring & QC',
      'BOQ & RAB Planning',
    ],
  },
  {
    id: 'web',
    title: { id: 'Full-Stack & IoT Development', en: 'Full-Stack & IoT Development' },
    items: [
      'React.js & Modern JS',
      'Node.js & Express.js',
      'MySQL Database Design',
      'RESTful APIs',
      'MQTT IoT Protocol',
      'Progressive Web Apps (PWA)',
      'GeoJSON / OpenStreetMap',
      'Git & GitHub Workflow',
    ],
  },
  {
    id: 'core',
    title: { id: 'Operational Leadership', en: 'Operational Leadership' },
    items: [
      '4-Hour SLA Incident Response',
      'Vendor & Field Team Lead (3–6 pax)',
      'Root Cause Analysis (RCA)',
      'HSE Compliance & QC Audit',
      'Warehouse & Material Control',
      'Technical Reporting (Excel/Docs)',
      'TOEIC 640 (Professional English)',
      'Cross-Stakeholder Coordination',
    ],
  },
];
