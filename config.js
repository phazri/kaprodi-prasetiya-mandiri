/* ============================================================================
   KONFIGURASI DATA — WEB RESMI PROGRAM STUDI KOMPUTERISASI AKUNTANSI
   ----------------------------------------------------------------------------
   Baris 1 di tabel kaprodi_content  -> data website prodi (diedit Kaprodi/admin)
   Baris 2 di tabel kaprodi_content  -> data HIMKASI (diedit role himkasi)

   Semua teks isian memakai LOREM IPSUM + label contoh, siap diganti lewat
   halaman admin masing-masing.
   ========================================================================== */

window.KAPRODI_CONFIG = {
  useApi: true,
  apiBase: 'api'
};

/* ======================= DATA WEBSITE PRODI ======================= */
window.DEFAULT_DATA = {
  kampus: 'POLITEKNIK PRASETIYA MANDIRI',
  kampusSub: 'Kampus Utama Kota Bogor',
  prodi: 'D3 Komputerisasi Akuntansi',
  tagline: 'Mencetak tenaga akuntansi yang kompeten, berintegritas, dan siap menghadapi era digital.',
  tahunBerdiri: '2005',
  jumlahLulusan: '1.200+',
  jumlahMitra: '25',
  jumlahDosen: '18',

  sejarah: [
    { tahun: '2005', judul: 'Lorem ipsum dolor sit amet', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.' },
    { tahun: '2010', judul: 'Lorem ipsum dolor sit amet', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.' },
    { tahun: '2018', judul: 'Lorem ipsum dolor sit amet', isi: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.' },
    { tahun: '2026', judul: 'Lorem ipsum dolor sit amet', isi: 'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit.' }
  ],

  visimisi: {
    visi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    misi: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.'
    ],
    fokusJudul: 'Fokus Pengembangan',
    fokusSub: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    fokus: [
      { no: '1', tahap: 'TAHAP I', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { no: '2', tahap: 'TAHAP II', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { no: '3', tahap: 'TAHAP III', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
      { no: '4', tahap: 'TAHAP IV', judul: 'Lorem ipsum', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' }
    ]
  },

  output: [
    { ikon: 'ledger', judul: 'Lulusan Kompeten', isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.' },
    { ikon: 'flask', judul: 'Riset & Pengabdian', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.' },
    { ikon: 'erp', judul: 'Inovasi Sistem Akuntansi', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.' },
    { ikon: 'award', judul: 'Prestasi Mahasiswa', isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.' }
  ],

  penulisan: {
    judul: 'Publikasi / Penulisan',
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
      { tahun: '2022', judul: 'Lorem ipsum dolor sit amet', keterangan: 'Consectetur adipiscing elit' }
    ]
  },

  dosen: [
    { nama: 'Lorem Ipsum', gelar: 'S.Ak., M.Si', jabatan: 'Dosen / Lorem', keahlian: 'Sistem Informasi Akuntansi', foto: '' },
    { nama: 'Lorem Ipsum', gelar: 'S.E., M.Ak', jabatan: 'Dosen / Lorem', keahlian: 'Akuntansi Keuangan', foto: '' },
    { nama: 'Lorem Ipsum', gelar: 'S.Ak., M.M', jabatan: 'Dosen / Lorem', keahlian: 'Audit & Perpajakan', foto: '' },
    { nama: 'Lorem Ipsum', gelar: 'S.E., M.Si', jabatan: 'Dosen / Lorem', keahlian: 'Manajemen Keuangan', foto: '' },
    { nama: 'Lorem Ipsum', gelar: 'S.Ak., M.Si', jabatan: 'Dosen / Lorem', keahlian: 'ERP & Data Analytics', foto: '' },
    { nama: 'Lorem Ipsum', gelar: 'S.E., M.Ak', jabatan: 'Dosen / Lorem', keahlian: 'Akuntansi Manajemen', foto: '' }
  ],

  kurikulum: [
    { semester: '1', judul: 'Lorem ipsum dolor sit amet', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
    { semester: '2', judul: 'Lorem ipsum dolor sit amet', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
    { semester: '3', judul: 'Lorem ipsum dolor sit amet', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.' },
    { semester: '4', judul: 'Lorem ipsum dolor sit amet', isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.' },
    { semester: '5', judul: 'Lorem ipsum dolor sit amet', isi: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.' },
    { semester: '6', judul: 'Lorem ipsum dolor sit amet', isi: 'Nullam varius, turpis et commodo pharetra, est eros bibendum elit.' }
  ],

  karier: [
    { nama: 'Akuntan', ikon: 'ledger', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
    { nama: 'Auditor', ikon: 'shield', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
    { nama: 'Analis Keuangan', ikon: 'chart', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
    { nama: 'Staf Perpajakan', ikon: 'invoice', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
    { nama: 'Konsultan SIA', ikon: 'spreadsheet', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' },
    { nama: 'Spesialis ERP', ikon: 'erp', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing.' }
  ],

  kerjasama: [
    { nama: 'Lorem Ipsum Group', jenis: 'Industri', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
    { nama: 'Lorem Ipsum Bank', jenis: 'Perbankan', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.' },
    { nama: 'Lorem Ipsum Consulting', jenis: 'Akuntansi', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit.' },
    { nama: 'Lorem Ipsum University', jenis: 'Akademik', isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.' }
  ],

  penelitian: [
    { judul: 'Lorem ipsum dolor sit amet', tahun: '2025', peneliti: 'Lorem Ipsum, dkk', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.' },
    { judul: 'Lorem ipsum dolor sit amet', tahun: '2024', peneliti: 'Lorem Ipsum, dkk', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
    { judul: 'Lorem ipsum dolor sit amet', tahun: '2023', peneliti: 'Lorem Ipsum, dkk', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.' }
  ],

  layanan: [
    { nama: 'Lorem Ipsum', ikon: 'users', isi: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt.' },
    { nama: 'Lorem Ipsum', ikon: 'ledger', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.' },
    { nama: 'Lorem Ipsum', ikon: 'bank', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.' },
    { nama: 'Lorem Ipsum', ikon: 'award', isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa.' }
  ],

  sambutan: {
    nama: 'Raden Muhammad Jiddan Aziz',
    gelar: 'S.Ak., M.Si',
    jabatan: 'Kepala Program Studi Komputerisasi Akuntansi',
    isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    foto: ''
  },

  kontak: {
    email: 'komputerisasiakuntansi@prasetiyamandiri.ac.id',
    alamat: 'Kampus Utama, Jl. Binamarga No. 19, Ciheulut, Baranangsiang, Bogor Timur 16143',
    wa: '0815-1000-0034'
  }
};

/* ======================= DATA WEB HIMKASI ======================= */
window.DEFAULT_HIMKASI = {
  nama: 'HIMKASI',
  namaLengkap: 'Himpunan Komputerisasi Akuntansi',
  prodi: 'D3 Komputerisasi Akuntansi',
  kampus: 'Politeknik Prasetiya Mandiri',
  tagline: 'Wadah aspirasi, kreativitas, dan pengembangan mahasiswa Komputerisasi Akuntansi.',
  deskripsi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  visi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  misi: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
    'Duis aute irure dolor in reprehenderit in voluptate velit.'
  ],
  pengurus: [
    { nama: 'Lorem Ipsum', jabatan: 'Ketua', foto: '' },
    { nama: 'Lorem Ipsum', jabatan: 'Wakil Ketua', foto: '' },
    { nama: 'Lorem Ipsum', jabatan: 'Sekretaris', foto: '' },
    { nama: 'Lorem Ipsum', jabatan: 'Bendahara', foto: '' }
  ],
  berita: [
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-11-20', kategori: 'Kegiatan', ringkasan: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.', isi: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-11-12', kategori: 'Pengumuman', ringkasan: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.', isi: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-11-05', kategori: 'Prestasi', ringkasan: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.', isi: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-28', kategori: 'Kegiatan', ringkasan: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.', isi: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-19', kategori: 'Pengumuman', ringkasan: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.', isi: 'Curabitur pretium tincidunt lacus, nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-10-08', kategori: 'Prestasi', ringkasan: 'Nullam varius, turpis et commodo pharetra, est eros bibendum elit.', isi: 'Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-30', kategori: 'Kegiatan', ringkasan: 'Integer in mauris eu nibh euismod gravida.', isi: 'Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-21', kategori: 'Pengumuman', ringkasan: 'Donec lobortis risus a elit, et aliquet massa et lorem.', isi: 'Donec lobortis risus a elit. Etiam aliquet massa et lorem. Mauris dapibus lacus auctor risus.', gambar: '', penulis: 'HIMKASI' },
    { judul: 'Lorem ipsum dolor sit amet', tanggal: '2026-09-10', kategori: 'Prestasi', ringkasan: 'Aenean tempor ullamcorper leo, vivamus quis turpis vitae libero.', isi: 'Aenean tempor ullamcorper leo. Vivamus quis turpis vitae libero pretium tincidunt.', gambar: '', penulis: 'HIMKASI' }
  ],
  kontak: {
    email: 'himkasi@prasetiyamandiri.ac.id',
    instagram: '',
    whatsapp: '0815-1000-0034'
  }
};
