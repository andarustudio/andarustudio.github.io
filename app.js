(function () {
  'use strict';

  var CATEGORIES = [
    { id: 'all', label: 'Semua' },
    { id: 'Website & Portal', label: 'Website & Portal' },
    { id: 'Sistem Bisnis & Kantor', label: 'Sistem Bisnis & Kantor' },
    { id: 'Utilitas Web', label: 'Utilitas Web' },
    { id: 'Desktop Rust & Otomasi', label: 'Desktop Rust & Otomasi' }
  ];

  var PROJECTS = [
    {
      id: 'sikoja-builder',
      name: 'SIKOJA Web Builder PRO',
      shortName: 'SIKOJA Builder',
      subtitle: 'Pembuat Halaman Web Profil & Portal Informasi',
      category: 'Website & Portal',
      version: 'Web Builder',
      benefit: 'Rilis halaman profil lebih cepat tanpa setup server rumit',
      icon: null,
      svgType: 'globe',
      summary: 'Aplikasi web untuk merancang dan menghasilkan halaman website profil serta portal informasi secara terstruktur langsung dari browser.',
      features: [
        'Menyusun blok informasi layanan, profil, dan tautan penting dengan tata letak responsif',
        'Pratinjau langsung tampilan halaman sebelum dipublikasikan ke domain atau hosting',
        'Mengurangi waktu produksi awal saat membangun website profil maupun halaman informasi'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web']
    },
    {
      id: 'sikoja-portal',
      name: 'Portal Web SIKOJA 2026',
      shortName: 'SIKOJA 2026',
      subtitle: 'Website Profil & Pusat Informasi Layanan Digital',
      category: 'Website & Portal',
      version: 'Portal Web',
      benefit: 'Informasi layanan tersaji rapi dan mudah diakses dari HP',
      icon: null,
      svgType: 'layout',
      summary: 'Website portal informasi modern yang dirancang untuk menyajikan profil lembaga, daftar layanan, dan pembaruan konten dalam tampilan yang bersih.',
      features: [
        'Navigasi terstruktur sehingga pengunjung langsung menemukan layanan yang dicari',
        'Tata letak ringan dan ramah layar smartphone maupun desktop',
        'Cocok sebagai referensi struktur website company profile dan portal publik'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Mobile-First UI']
    },
    {
      id: 'qr-craft',
      name: 'QR Craft — Pembuat QR Code Bisnis',
      shortName: 'QR Craft',
      subtitle: 'Generator QR Code untuk Menu, Katalog & WhatsApp',
      category: 'Website & Portal',
      version: 'Web Tool',
      benefit: 'Hubungkan materi cetak langsung ke WhatsApp & katalog online',
      icon: null,
      svgType: 'qrcode',
      summary: 'Alat pembuat kode QR modern langsung di browser untuk kebutuhan promosi offline ke online seperti menu restoran, kartu nama, brosur, dan tautan WhatsApp.',
      features: [
        'Membuat QR Code instan untuk link website, profil Lynk.id, katalog produk, atau chat WhatsApp',
        'Berjalan lokal di browser tanpa ketergantungan layanan berlangganan atau batas scan',
        'Siap diunduh untuk keperluan desain cetak kemasan, banner toko, dan media promosi'
      ],
      stack: ['HTML5', 'Canvas / SVG', 'JavaScript', 'Offline Ready']
    },
    {
      id: 'nota-invoice',
      name: 'Nota Studio Pro & Invoice Generator',
      shortName: 'Nota Studio',
      subtitle: 'Pembuat Invoice, Nota Kontan & Struk Usaha',
      category: 'Sistem Bisnis & Kantor',
      version: 'Business App',
      benefit: 'Tagihan klien terlihat rapi dan siap kirim via WhatsApp',
      icon: null,
      svgType: 'receipt',
      summary: 'Sistem pembuat nota penjualan, invoice perusahaan (termasuk implementasi khusus PT. Prospera), dan struk usaha dengan katalog barang, riwayat, serta ekspor PDF.',
      features: [
        'Editor visual profil usaha, daftar item, diskon, pajak, dan penomoran invoice otomatis',
        'Tombol salin ringkasan untuk WhatsApp, ekspor file HTML klien, dan cetak PDF A4/struk',
        'Menjaga identitas merek tetap konsisten pada setiap dokumen tagihan yang dikirim ke pelanggan'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Print PDF & WA Summary']
    },
    {
      id: 'penjadwalan-pa',
      name: 'Sistem Penjadwalan Otomatis Sidang PA',
      shortName: 'Penjadwalan PA',
      subtitle: 'Sistem Informasi Penjadwalan Ujian & Sidang Otomatis',
      category: 'Sistem Bisnis & Kantor',
      version: 'Web System',
      benefit: 'Menyusun jadwal bebas bentrok dalam hitungan detik',
      icon: null,
      svgType: 'calendar',
      summary: 'Sistem informasi berbasis web untuk menyusun jadwal sidang dan ujian secara otomatis dengan memperhitungkan ketersediaan waktu, ruang, serta pihak terkait.',
      features: [
        'Otomasi alokasi slot jadwal untuk menekan risiko jadwal ganda atau bentrok ruangan',
        'Tampilan tabel jadwal terstruktur yang mudah ditinjau dan dibagikan oleh tim administrasi',
        'Memangkas pekerjaan penyusunan jadwal manual yang sebelumnya memakan waktu berjam-jam'
      ],
      stack: ['HTML5', 'JavaScript', 'Scheduling Logic', 'Web Dashboard']
    },
    {
      id: 'suite-administrasi',
      name: 'Suite Administrasi Digital (ST, SKP & Logbook)',
      shortName: 'Suite Administrasi',
      subtitle: 'Generator Surat Tugas, Laporan SKP & Logbook Digital',
      category: 'Sistem Bisnis & Kantor',
      version: '3 Web Modules',
      benefit: 'Dokumen resmi kantor seragam tanpa salah format',
      icon: null,
      svgType: 'filecheck',
      summary: 'Kumpulan sistem web administrasi untuk menerbitkan Surat Tugas, menyusun Laporan Kegiatan (SKP), dan mencatat Logbook Laboratorium secara terstandar.',
      features: [
        'Generator Surat Tugas & Surat Tugas Kerjasama dengan format surat resmi siap cetak',
        'Generator Laporan Kegiatan (SKP) dan Logbook Laboratorium Digital untuk pencatatan rutin',
        'Mempercepat alur kerja staf administrasi dan menjaga kerapian arsip dokumen'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Document Generator']
    },
    {
      id: 'foodprofit-hpp',
      name: 'Andaru FoodProfit Pro & Kalkulator HPP UMKM',
      shortName: 'FoodProfit & HPP',
      subtitle: 'Kalkulator Biaya Produksi & Penentu Harga Jual',
      category: 'Sistem Bisnis & Kantor',
      version: 'Web & Excel',
      benefit: 'Hindari margin tergerus dan tentukan harga jual dengan pasti',
      icon: null,
      svgType: 'calculator',
      summary: 'Alat bantu hitung Harga Pokok Produksi (HPP), rincian bahan baku per porsi, biaya kemasan, dan simulasi margin laba untuk pelaku UMKM dan bisnis kuliner.',
      features: [
        'Menghitung biaya resep, penyusutan, dan komisi marketplace agar harga jual tetap untung',
        'Tersedia dalam versi web HTML interaktif maupun template Microsoft Excel siap pakai',
        'Cocok dijadikan produk digital bernilai tinggi maupun alat internal tim operasional usaha'
      ],
      stack: ['HTML5', 'JavaScript', 'Microsoft Excel', 'Panduan PDF']
    },
    {
      id: 'suite-dokumen-lokal',
      name: 'PDFusion Pro & Suite Dokumen Kantor Lokal',
      shortName: 'Suite Dokumen',
      subtitle: 'Gabung PDF, Kompresor DOCX/Gambar & Flattener 2K',
      category: 'Utilitas Web',
      version: '6 Web Tools',
      benefit: 'Olah dokumen penting perusahaan tanpa unggah ke server luar',
      icon: null,
      svgType: 'layers',
      summary: 'Enam utilitas web client-side untuk mengelola berkas kantor: PDFusion Pro, Kompresor PDF & DOCX massal, ProCompressor gambar, Signature Flattener 2K, dan Hash Checker.',
      features: [
        'Menggabungkan, mengompres, memberi background, hingga meratakan tanda tangan PDF resolusi 2K',
        'Kompresi massal DOCX dan gambar (ProCompressor) langsung di memori browser lokal',
        'Menjaga kerahasiaan dokumen bisnis karena seluruh file tidak pernah dikirim ke server pihak ketiga'
      ],
      stack: ['Client-Side Web', 'HTML5 File API', 'Canvas 2K', 'Zero Upload']
    },
    {
      id: 'prd-studio',
      name: 'PRD Studio — Perancang Spesifikasi Produk',
      shortName: 'PRD Studio',
      subtitle: 'Studio Penyusun Product Requirements Document',
      category: 'Utilitas Web',
      version: 'Web Studio',
      benefit: 'Ide aplikasi terdokumentasi rapi sehingga minim revisi saat bangun',
      icon: null,
      svgType: 'filetext',
      summary: 'Aplikasi web interaktif untuk menyusun dokumen spesifikasi produk (PRD) dalam mode ringkas 4 langkah maupun spesifikasi lengkap 7 langkah dengan pratinjau langsung.',
      features: [
        'Memandu pemilik bisnis merumuskan masalah, target pengguna, prioritas fitur, KPI, dan alur layar',
        'Autosave draft lokal dengan contoh preset siap pakai untuk mempercepat perencanaan proyek',
        'Membantu klien dan developer menyamakan pemahaman sebelum tahap pengkodean dimulai'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Live Preview']
    },
    {
      id: 'shama',
      name: 'Shama — CPU & GPU Limiter',
      shortName: 'Shama',
      subtitle: 'Pengendali Suhu & Daya CPU/GPU Windows',
      category: 'Desktop Rust & Otomasi',
      version: 'v1.4.0',
      benefit: 'Jaga laptop dan PC kerja tetap dingin, senyap, dan stabil',
      icon: 'assets/shama-icon.png',
      svgType: 'cpu',
      philosophy: 'Filosofi nama: diambil dari bahasa Sanskerta (Shama) yang berarti ketenangan dan pengendalian diri dalam meredam panas berlebih.',
      summary: 'Aplikasi desktop Windows native berbasis Rust untuk memantau serta membatasi daya dan clock CPU/GPU secara dinamis berdasarkan suhu perangkat.',
      features: [
        'Deteksi otomatis prosesor Intel/AMD serta GPU NVIDIA (NVML C-ABI), AMD, dan Intel',
        'Mode Dinamis berbasis ambang suhu dengan histeresis dan 4 preset cepat siap pakai',
        'Arsitektur Daemon + UI DirectX 12 on-demand dengan beban GPU ~0% saat berada di System Tray'
      ],
      stack: ['Rust', 'eframe / wgpu DX12', 'NVML C-ABI', 'Windows Power Plan']
    },
    {
      id: 'raksha',
      name: 'Raksha — Windows Privacy Blocker & Tweaking',
      shortName: 'Raksha',
      subtitle: 'Hardening Privasi, Tweaking Sistem & Rotasi MAC',
      category: 'Desktop Rust & Otomasi',
      version: 'v1.6.0',
      benefit: 'Lindungi privasi perangkat kerja dan percepat respons Windows',
      icon: 'assets/raksha-icon.png',
      svgType: 'shield',
      philosophy: 'Filosofi nama: diambil dari bahasa Sanskerta (Raksha) yang berarti perlindungan menyeluruh terhadap keamanan dan privasi sistem.',
      summary: 'Utilitas desktop Rust untuk menonaktifkan telemetri Windows 10/11 dalam satu klik, menerapkan kebijakan privasi browser, tweaking Explorer, dan rotasi MAC otomatis.',
      features: [
        'Profil hardening Aman, Seimbang, dan Maksimal dilengkapi backup JSON dan restore presisi',
        'Kebijakan privasi untuk Chrome, Edge, dan Firefox serta Watchdog anti-reset Windows Update',
        'Tab Tweaking performa dan rotasi MAC Address LAA otomatis saat startup atau pergantian Wi-Fi'
      ],
      stack: ['Rust', 'eframe / wgpu DX12', 'Win32 Firewall & Policy', 'Task Scheduler XML']
    },
    {
      id: 'kosha-anka-macroflow',
      name: 'Kosha, Anka & MacroFlow Productivity Suite',
      shortName: 'Productivity Suite',
      subtitle: 'Clipboard Manager, Bookmark Manager & Otomasi Browser',
      category: 'Desktop Rust & Otomasi',
      version: 'v2.3 / v1.0 / v3.27',
      benefit: 'Otomatisasi kerja harian berulang tanpa mengganggu alur utama',
      icon: 'assets/kosha-icon.png',
      svgType: 'workflow',
      philosophy: 'Kosha (wadah simpanan tertata) dan Anka (penanda rujukan) dipadukan dengan MacroFlow untuk mempercepat kerja operasional berulang.',
      summary: 'Tiga produk produktivitas lokal: Kosha (Multiple Clipboard multi-format), Anka (Multi-Browser Bookmark Manager + ekspor Excel), dan MacroFlow (ekstensi otomasi Chrome + Companion Windows).',
      features: [
        'Kosha v2.3.0: Multi-slot clipboard teks, gambar, dan file via Win32 serta kompatibel Terminal/RDP',
        'Anka v1.0.0: Impor bookmark lintas Chrome, Edge, Brave, Firefox lalu ekspor ke HTML dan Excel (.xlsx)',
        'MacroFlow v3.27.0: Ekstensi Chrome MV3 perekam workflow, OCR on-demand, dan integrasi data Excel'
      ],
      stack: ['Rust (wgpu DX12)', 'Chrome Extension MV3', 'Win32 API', 'Excel Export']
    }
  ];

  var DESKTOP_SHOWCASE = [
    {
      id: 'shama',
      name: 'Shama — CPU & GPU Limiter',
      shortName: 'Shama',
      subtitle: 'Pengendali Suhu & Daya CPU/GPU Windows',
      version: 'v1.4.0',
      icon: 'assets/shama-icon.png',
      toggles: [
        { label: 'Mode Dinamis Suhu (Histeresis)', hint: 'Aktifkan batas saat GPU >= 75°C, pulihkan <= 65°C', on: true },
        { label: 'Batas Turbo Boost CPU', hint: 'Jaga temperatur prosesor via Windows Power Plan', on: true },
        { label: 'Autostart Minimized ke Tray', hint: 'Jalan senyap di latar belakang saat Windows menyala', on: false }
      ]
    },
    {
      id: 'raksha',
      name: 'Raksha — Windows Privacy Blocker & Tweaking',
      shortName: 'Raksha',
      subtitle: 'Hardening Privasi, Tweaking & Rotasi MAC',
      version: 'v1.6.0',
      icon: 'assets/raksha-icon.png',
      toggles: [
        { label: 'Blokir Telemetri & Windows Recall', hint: 'Nonaktifkan DiagTrack, Copilot, dan AllowTelemetry', on: true },
        { label: 'Watchdog Anti-Reset Windows Update', hint: 'Jaga kebijakan privasi tetap aktif pasca pembaruan', on: true },
        { label: 'Rotasi MAC Address Berkala', hint: 'Acak alamat fisik LAA setiap pergantian Wi-Fi SSID', on: false }
      ]
    },
    {
      id: 'kosha',
      name: 'Kosha — Multiple Clipboard',
      shortName: 'Kosha',
      subtitle: 'Manajer Clipboard Multi-Slot & Multi-Format',
      version: 'v2.3.0',
      icon: 'assets/kosha-icon.png',
      toggles: [
        { label: 'Simpan Multi-Format Penuh', hint: 'Pertahankan format HTML, gambar, dan berkas mentah', on: true },
        { label: 'Mode Kompatibel Terminal & RDP', hint: 'Gunakan Shift+Insert otomatis di cmd, pwsh, dan mstsc', on: true },
        { label: 'Auto-Clear Slot Saat Idle', hint: 'Bersihkan isi slot otomatis setelah jeda tidak aktif', on: false }
      ]
    },
    {
      id: 'anka',
      name: 'Anka — Multi Browser Bookmark Manager',
      shortName: 'Anka',
      subtitle: 'Impor, Audit & Ekspor Bookmark Lintas Browser',
      version: 'v1.0.0',
      icon: 'assets/anka-icon.png',
      toggles: [
        { label: 'Deteksi Duplikat URL Saat Impor', hint: 'Lewati tautan identik ketika menggabungkan browser', on: true },
        { label: 'Mode Penyimpanan Portable', hint: 'Simpan workspace.json tepat di folder aplikasi', on: true },
        { label: 'Bersihkan Folder Kosong Otomatis', hint: 'Hapus direktori tanpa isi setelah proses penggabungan', on: false }
      ]
    }
  ];

  function getSvgIcon(type) {
    var icons = {
      globe: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>',
      layout: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>',
      qrcode: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"></rect><rect width="5" height="5" x="16" y="3" rx="1"></rect><rect width="5" height="5" x="3" y="16" rx="1"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg>',
      receipt: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"></path><path d="M8 7h8"></path><path d="M8 11h8"></path><path d="M8 15h5"></path></svg>',
      calendar: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>',
      filecheck: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="m9 15 2 2 4-4"></path></svg>',
      calculator: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"></rect><line x1="8" x2="16" y1="6" y2="6"></line><line x1="16" x2="16" y1="14" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>',
      layers: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"></path><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"></path><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"></path></svg>',
      filetext: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>',
      cpu: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"></rect><rect width="6" height="6" x="9" y="9" rx="1"></rect><path d="M15 2v2"></path><path d="M15 20v2"></path><path d="M2 15h2"></path><path d="M2 9h2"></path><path d="M20 15h2"></path><path d="M20 9h2"></path><path d="M9 2v2"></path><path d="M9 20v2"></path></svg>',
      shield: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>',
      workflow: '<svg class="ico-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"></rect><path d="M7 11v4a2 2 0 0 0 2 2h4"></path><rect width="8" height="8" x="13" y="13" rx="2"></rect></svg>'
    };
    return icons[type] || icons.layers;
  }

  var checkSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>';
  var arrowRightSvg = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Theme Toggle */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var sunIcon = document.getElementById('theme-icon-sun');
  var moonIcon = document.getElementById('theme-icon-moon');

  function syncThemeIcon() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    sunIcon.style.display = isDark ? 'inline-block' : 'none';
    moonIcon.style.display = isDark ? 'none' : 'inline-block';
  }

  syncThemeIcon();

  themeToggleBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('andarustudio_theme', next); } catch (e) {}
    syncThemeIcon();
  });

  /* Mobile Drawer */
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileDrawer = document.getElementById('mobile-drawer');

  mobileMenuBtn.addEventListener('click', function () {
    var open = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  mobileDrawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* Portfolio Filters & Search */
  var activeCategory = 'all';
  var searchQuery = '';
  var filtersEl = document.getElementById('category-filters');
  var projectsGridEl = document.getElementById('projects-grid');
  var projectsEmptyEl = document.getElementById('projects-empty');
  var searchInputEl = document.getElementById('project-search');
  var resetFiltersBtn = document.getElementById('reset-filters-btn');

  function getCategoryCount(catId) {
    if (catId === 'all') return PROJECTS.length;
    return PROJECTS.filter(function (p) { return p.category === catId; }).length;
  }

  function renderFilters() {
    filtersEl.innerHTML = CATEGORIES.map(function (cat) {
      var isActive = activeCategory === cat.id;
      return (
        '<button type="button" class="filter-btn' + (isActive ? ' active' : '') + '" data-cat="' + escapeHtml(cat.id) + '">' +
          '<span>' + escapeHtml(cat.label) + '</span>' +
          '<span class="filter-count">' + getCategoryCount(cat.id) + '</span>' +
        '</button>'
      );
    }).join('');

    filtersEl.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-cat');
        renderFilters();
        renderCatalog();
      });
    });
  }

  function renderCatalog() {
    var q = searchQuery.trim().toLowerCase();
    var filtered = PROJECTS.filter(function (p) {
      var matchCat = activeCategory === 'all' || p.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      var haystack = [
        p.name,
        p.subtitle,
        p.category,
        p.benefit,
        p.summary,
        p.version,
        p.stack.join(' '),
        p.features.join(' ')
      ].join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      projectsGridEl.innerHTML = '';
      projectsEmptyEl.style.display = 'block';
      return;
    }

    projectsEmptyEl.style.display = 'none';
    projectsGridEl.innerHTML = filtered.map(function (p) {
      var iconMarkup = p.icon
        ? '<img src="' + escapeHtml(p.icon) + '" alt="Ikon ' + escapeHtml(p.shortName) + '" width="40" height="40">'
        : getSvgIcon(p.svgType);

      var stackTags = p.stack.slice(0, 2).map(function (s) {
        return '<span class="tag-chip">' + escapeHtml(s) + '</span>';
      }).join('');

      return (
        '<button type="button" class="project-card" data-project-id="' + escapeHtml(p.id) + '">' +
          '<div>' +
            '<div class="project-card-head">' +
              '<div class="project-icon-box">' + iconMarkup + '</div>' +
              '<span class="version-pill">' + escapeHtml(p.version) + '</span>' +
            '</div>' +
            '<div class="project-cat">' + escapeHtml(p.category) + '</div>' +
            '<h3 class="project-title">' + escapeHtml(p.name) + '</h3>' +
            '<div class="project-benefit">' + escapeHtml(p.benefit) + '</div>' +
            '<p class="project-desc">' + escapeHtml(p.summary) + '</p>' +
            '<div class="stack-row" style="margin-bottom:16px;">' + stackTags + '</div>' +
          '</div>' +
          '<div class="project-card-foot">' +
            '<span>Lihat detail &amp; manfaat</span>' +
            arrowRightSvg +
          '</div>' +
        '</button>'
      );
    }).join('');

    projectsGridEl.querySelectorAll('.project-card').forEach(function (card) {
      card.addEventListener('click', function () {
        openProjectModal(card.getAttribute('data-project-id'));
      });
    });
  }

  searchInputEl.addEventListener('input', function () {
    searchQuery = searchInputEl.value;
    renderCatalog();
  });

  resetFiltersBtn.addEventListener('click', function () {
    activeCategory = 'all';
    searchQuery = '';
    searchInputEl.value = '';
    renderFilters();
    renderCatalog();
  });

  /* Interactive Desktop Craft Preview */
  var activeShowcaseId = 'shama';
  var showcaseBody = document.getElementById('showcase-body');
  var showcaseTabs = document.querySelectorAll('.window-tab');

  function getShowcaseStatus(app) {
    var activeCount = app.toggles.filter(function (t) { return t.on; }).length;
    if (activeCount === app.toggles.length) return { cls: 'active', label: 'Semua Aktif' };
    if (activeCount === 0) return { cls: 'paused', label: 'Nonaktif' };
    return { cls: 'partial', label: activeCount + ' dari ' + app.toggles.length + ' Aktif' };
  }

  function renderShowcase() {
    var app = DESKTOP_SHOWCASE.find(function (p) { return p.id === activeShowcaseId; });
    if (!app) return;
    var st = getShowcaseStatus(app);

    var togglesHtml = app.toggles.map(function (t, idx) {
      return (
        '<div class="toggle-row">' +
          '<div>' +
            '<span class="toggle-label">' + escapeHtml(t.label) + '</span>' +
            '<span class="toggle-hint">' + escapeHtml(t.hint) + '</span>' +
          '</div>' +
          '<button type="button" class="andaru-switch" role="switch" aria-checked="' + (t.on ? 'true' : 'false') + '" aria-label="' + escapeHtml(t.label) + '" data-toggle-idx="' + idx + '">' +
            '<span class="andaru-switch-thumb"></span>' +
          '</button>' +
        '</div>'
      );
    }).join('');

    showcaseBody.innerHTML =
      '<div class="showcase-head">' +
        '<div class="showcase-identity">' +
          '<img src="' + escapeHtml(app.icon) + '" alt="Ikon ' + escapeHtml(app.shortName) + '" class="showcase-icon" width="44" height="44">' +
          '<div>' +
            '<h3 class="showcase-title">' + escapeHtml(app.name) + '</h3>' +
            '<p class="showcase-subtitle">' + escapeHtml(app.subtitle) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="showcase-badges">' +
          '<span class="version-pill">' + escapeHtml(app.version) + '</span>' +
          '<span class="status-pill ' + st.cls + '">' + escapeHtml(st.label) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="toggle-list">' + togglesHtml + '</div>' +
      '<div class="window-footer">' +
        '<span>Klik toggle untuk menguji respons komponen antarmuka</span>' +
        '<a href="https://wa.me/6285117439988?text=' + encodeURIComponent('Halo AndaruStudio, saya tertarik dengan aplikasi ' + app.name) + '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">' +
          '<span>Tanya ' + escapeHtml(app.shortName) + '</span>' +
          arrowRightSvg +
        '</a>' +
      '</div>';

    showcaseBody.querySelectorAll('.andaru-switch').forEach(function (sw) {
      sw.addEventListener('click', function () {
        var idx = parseInt(sw.getAttribute('data-toggle-idx'), 10);
        app.toggles[idx].on = !app.toggles[idx].on;
        renderShowcase();
      });
    });
  }

  showcaseTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeShowcaseId = tab.getAttribute('data-app');
      showcaseTabs.forEach(function (t) {
        var selected = t === tab;
        t.classList.toggle('active', selected);
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
      renderShowcase();
    });
  });

  /* Project Detail Modal */
  var modalEl = document.getElementById('project-modal');
  var modalCloseBtn = document.getElementById('modal-close');
  var modalIconBox = document.getElementById('modal-icon-box');
  var modalTitle = document.getElementById('modal-title');
  var modalMeta = document.getElementById('modal-meta');
  var modalBenefit = document.getElementById('modal-benefit');
  var modalPhilosophy = document.getElementById('modal-philosophy');
  var modalDesc = document.getElementById('modal-desc');
  var modalFeatures = document.getElementById('modal-features');
  var modalStack = document.getElementById('modal-stack');
  var modalWa = document.getElementById('modal-wa');
  var lastFocusedEl = null;

  function openProjectModal(projectId) {
    var p = PROJECTS.find(function (item) { return item.id === projectId; });
    if (!p) return;

    lastFocusedEl = document.activeElement;

    modalIconBox.innerHTML = p.icon
      ? '<img src="' + escapeHtml(p.icon) + '" alt="Ikon ' + escapeHtml(p.shortName) + '" width="40" height="40">'
      : getSvgIcon(p.svgType);

    modalTitle.textContent = p.name;
    modalMeta.innerHTML =
      '<span>' + escapeHtml(p.category) + '</span>' +
      '<span class="version-pill">' + escapeHtml(p.version) + '</span>';

    modalBenefit.textContent = 'Nilai bisnis: ' + p.benefit;

    if (p.philosophy) {
      modalPhilosophy.textContent = p.philosophy;
      modalPhilosophy.style.display = 'block';
    } else {
      modalPhilosophy.style.display = 'none';
    }

    modalDesc.textContent = p.summary;
    modalFeatures.innerHTML = p.features.map(function (f) {
      return '<li>' + checkSvg + '<span>' + escapeHtml(f) + '</span></li>';
    }).join('');

    modalStack.innerHTML = p.stack.map(function (s) {
      return '<span class="tag-chip">' + escapeHtml(s) + '</span>';
    }).join('');

    var waText = 'Halo AndaruStudio, saya tertarik membuat atau menggunakan solusi seperti ' + p.name;
    modalWa.href = 'https://wa.me/6285117439988?text=' + encodeURIComponent(waText);

    modalEl.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    modalEl.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  modalCloseBtn.addEventListener('click', closeProjectModal);

  modalEl.addEventListener('click', function (e) {
    if (e.target === modalEl) {
      closeProjectModal();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalEl.classList.contains('open')) {
      closeProjectModal();
    }
  });

  /* Initial Render */
  renderFilters();
  renderCatalog();
  renderShowcase();
})();
