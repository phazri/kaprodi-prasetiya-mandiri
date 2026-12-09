/* ============================================================================
   KONFIGURASI FRONTEND
   ----------------------------------------------------------------------------
   Web mengambil data dari api/get.php (MySQL).
   Kalau API belum tersedia / belum dikonfigurasi, web tetap tampil memakai
   DEFAULT_DATA di bawah ini (mode preview).

   Seluruh teks isian memakai LOREM IPSUM sementara.
   Identitas Kaprodi & info kampus tetap dari data asli.
   ========================================================================== */

window.KAPRODI_CONFIG = {
  useApi: true,
  apiBase: 'api'
};

window.DEFAULT_DATA = {
  kampus: 'POLITEKNIK PRASETIYA MANDIRI',
  kampusSub: 'Kampus Utama Kota Bogor · D3 Komputerisasi Akuntansi',
  prodi: 'D3 Komputerisasi Akuntansi',
  namaDepan: 'Raden Muhammad',
  namaUtama: 'Jiddan Aziz',
  gelar: 'S.Ak., M.Si',
  jabatan: 'Kepala Program Studi Komputerisasi Akuntansi',
  tagline: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  badgeNama: 'Raden Muhammad Jiddan Aziz',
  badgeJabatan: 'Kaprodi Komputerisasi Akuntansi',
  fotoUrl: '',

  welcome: [
    {
      no: '01',
      judul: 'Sambutan Kaprodi',
      isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      ikon: 'users'
    },
    {
      no: '02',
      judul: 'Peluang dan Tantangan',
      isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
      ikon: 'chart'
    },
    {
      no: '03',
      judul: 'Harapan',
      isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta.',
      ikon: 'target'
    }
  ],

  about: {
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus quis turpis vitae libero pretium tincidunt. Nulla facilisi. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    pendidikan: [
      { tahun: '2020', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { tahun: '2014', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { tahun: '2010', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' }
    ],
    keahlian: ['Sistem Informasi Akuntansi', 'Akuntansi Keuangan', 'Audit Internal', 'Perpajakan', 'ERP & Sistem ERP', 'Data Analytics', 'Excel & Business Intelligence', 'Pengendalian Internal'],
    pengalaman: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi euismod, nunc vitae tincidunt aliquam, velit mauris tincidunt urna, non tempor libero nisl eget mauris. Aenean sit amet arcu vitae enim faucibus vehicula.',
    kutipan: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    statistik: [
      { nilai: '15+', label: 'Lorem ipsum' },
      { nilai: '6', label: 'Lorem ipsum' },
      { nilai: '20+', label: 'Lorem ipsum' }
    ]
  },

  visimisi: {
    visi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    misi: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.'
    ],
    roadmapJudul: 'Fokus Pengembangan (Roadmap)',
    roadmapSub: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    roadmap: [
      { no: '1', tahap: 'TAHAP I', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
      { no: '2', tahap: 'TAHAP II', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
      { no: '3', tahap: 'TAHAP III', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
      { no: '4', tahap: 'TAHAP IV', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }
    ]
  },

  program: [
    {
      tag: 'LOREM', ikon: 'erp', judul: 'Lorem ipsum dolor sit amet',
      isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      poin: ['Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit', 'Sed do eiusmod tempor incididunt']
    },
    {
      tag: 'LOREM', ikon: 'ledger', judul: 'Lorem ipsum dolor sit amet',
      isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      poin: ['Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit', 'Sed do eiusmod tempor incididunt']
    },
    {
      tag: 'LOREM', ikon: 'award', judul: 'Lorem ipsum dolor sit amet',
      isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      poin: ['Lorem ipsum dolor sit amet', 'Consectetur adipiscing elit', 'Sed do eiusmod tempor incididunt']
    }
  ],

  karier: [
    { nama: 'Lorem ipsum', ikon: 'ledger', desc: 'Consectetur adipiscing elit, sed do eiusmod.' },
    { nama: 'Lorem ipsum', ikon: 'shield', desc: 'Consectetur adipiscing elit, sed do eiusmod.' },
    { nama: 'Lorem ipsum', ikon: 'chart', desc: 'Consectetur adipiscing elit, sed do eiusmod.' },
    { nama: 'Lorem ipsum', ikon: 'invoice', desc: 'Consectetur adipiscing elit, sed do eiusmod.' },
    { nama: 'Lorem ipsum', ikon: 'spreadsheet', desc: 'Consectetur adipiscing elit, sed do eiusmod.' },
    { nama: 'Lorem ipsum', ikon: 'erp', desc: 'Consectetur adipiscing elit, sed do eiusmod.' }
  ],

  berita: [
    {
      judul: 'Lorem ipsum dolor sit amet',
      tanggal: '2026-11-20',
      kategori: 'Kegiatan',
      ringkasan: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      gambar: '',
      penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet',
      tanggal: '2026-11-12',
      kategori: 'Pengumuman',
      ringkasan: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
      gambar: '',
      penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet',
      tanggal: '2026-11-05',
      kategori: 'Prestasi',
      ringkasan: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus.',
      gambar: '',
      penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-28', kategori: 'Kegiatan',
      ringkasan: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
      isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
      gambar: '', penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-19', kategori: 'Pengumuman',
      ringkasan: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
      isi: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
      gambar: '', penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-08', kategori: 'Prestasi',
      ringkasan: 'Nullam varius, turpis et commodo pharetra, est eros bibendum elit.',
      isi: 'Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.',
      gambar: '', penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-30', kategori: 'Kegiatan',
      ringkasan: 'Integer in mauris eu nibh euismod gravida.',
      isi: 'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam aliquet massa et lorem.',
      gambar: '', penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-21', kategori: 'Pengumuman',
      ringkasan: 'Donec lobortis risus a elit, et aliquet massa et lorem.',
      isi: 'Donec lobortis risus a elit. Etiam aliquet massa et lorem. Mauris dapibus lacus auctor risus. Aenean tempor ullamcorper leo.',
      gambar: '', penulis: 'HIMKASI'
    },
    {
      judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-10', kategori: 'Prestasi',
      ringkasan: 'Aenean tempor ullamcorper leo, vivamus quis turpis vitae libero.',
      isi: 'Aenean tempor ullamcorper leo. Vivamus quis turpis vitae libero pretium tincidunt. Nulla facilisi. Pellentesque habitant morbi tristique senectus.',
      gambar: '', penulis: 'HIMKASI'
    }
  ],

  publikasi: {
    judul: 'Publikasi / Karya Ilmiah',
    sub: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    buku: [
      { judul: 'Lorem ipsum dolor sit amet', meta: 'Consectetur adipiscing elit, 2024 — ISBN 000-000-000-0' },
      { judul: 'Lorem ipsum dolor sit amet', meta: 'Consectetur adipiscing elit, 2022 — ISBN 000-000-000-0' }
    ],
    jurnal: [
      { judul: 'Lorem ipsum dolor sit amet', meta: 'Consectetur Adipiscing, Vol. 1 (1), 2025 — DOI 00.0000/0000' },
      { judul: 'Lorem ipsum dolor sit amet', meta: 'Consectetur Adipiscing, Vol. 2 (2), 2024 — DOI 00.0000/0000' }
    ],
    penghargaan: [
      { tahun: '2024', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit' },
      { tahun: '2022', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit' },
      { tahun: '2019', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit' }
    ]
  },

  kontak: {
    sambutan: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
    jam: 'Lorem',
    jamLabel: 'Lorem ipsum dolor',
    ruang: 'Lorem',
    ruangLabel: 'Lorem ipsum dolor',
    email: 'lorem@prasetiyamandiri.ac.id',
    alamat: 'Kampus Utama, Jl. Binamarga No. 19, Ciheulut, Baranangsiang, Bogor Timur 16143',
    wa: '0815-1000-0034',
    linkedin: '',
    scholar: '',
    researchgate: '',
    scopus: ''
  },

  footerNama: 'Raden Muhammad Jiddan Aziz, S.Ak., M.Si'
};
