# Website Prodi & HIMKASI — Komputerisasi Akuntansi

Politeknik Prasetiya Mandiri · Program Studi D3 Komputerisasi Akuntansi

Dua website dalam satu sistem PHP + MySQL:

| Website | URL | Pengelola |
|---|---|---|
| **Website resmi prodi** | `/index.html` | Kaprodi / admin kampus (role `kaprodi`, `admin`) |
| **Sub-web HIMKASI** | `/himkasi/index.html` | HIMKASI (role `himkasi`) |

## Isi folder

| File | Fungsi |
|---|---|
| `index.html`, `app.js` | Website prodi (sejarah, profil, output, dosen, kurikulum, karier, kerjasama, penelitian, layanan, sambutan kaprodi, kontak) |
| `admin.php` | Halaman login + edit data prodi |
| `himkasi/` | Sub-web HIMKASI: `index.html`, `app.js`, `admin.php` |
| `config.js` | `DEFAULT_DATA` (prodi) + `DEFAULT_HIMKASI` (himpunan) |
| `config.php` | **Kredensial MySQL (WAJIB diisi)** |
| `db.php` | Koneksi PDO |
| `database.sql` | Struktur tabel (2 baris konten) |
| `api/` | `get.php`, `save.php`, `login.php`, `logout.php`, `me.php`, `password.php`, `upload.php` |
| `uploads/` | Gambar hasil upload dari form admin |

## Alur data

```
id = 1 → data website prodi   → diedit role kaprodi / admin
id = 2 → data website HIMKASI → diedit role himkasi

Pengunjung → baca data (tanpa login)
Kaprodi/HIMKASI → login → form → simpan → MySQL → web berubah
```

## Langkah setup

### 1. Database
Buat database MySQL, lalu import `database.sql` lewat phpMyAdmin. Tabel:
- `kaprodi_content` — berisi **2 baris**: `id=1` (prodi) dan `id=2` (HIMKASI)
- `admin_users` — akun pengguna

### 2. Koneksi
Isi `config.php`:
```php
return [
    'host'=>'localhost', 'dbname'=>'ppm_kaprodi',
    'user'=>'user_db', 'pass'=>'password_db', 'charset'=>'utf8mb4'
];
```

### 3. Buat akun (lewat phpMyAdmin → `admin_users` → Insert)
`password_hash` harus berupa **hash**, bukan password teks. Buat dengan:
```
php -r "echo password_hash('PASSWORD_ANDA', PASSWORD_DEFAULT);"
```

| Email | Role | Bisa mengedit |
|---|---|---|
| `kaprodi@...` | `kaprodi` | Website prodi |
| `admin@...` | `admin` | Website prodi |
| `himkasi@...` | `himkasi` | Website HIMKASI saja |

### 4. Pakai
- Prodi: `admin.php` → login → 13 tab → **Simpan Perubahan**
- HIMKASI: `himkasi/admin.php` → login → tab Identitas, Pengurus, Berita, Kontak

Sebelum database diisi, kedua web tetap tampil memakai data default di `config.js` (mode preview).

## Isi website prodi
Sejarah · Profil (Visi, Misi, Fokus Pengembangan) · Output Prodi · Penulisan/Publikasi · Dosen · Kurikulum · Peluang Kerja · Kerjasama · Penelitian · Layanan · Sambutan Kaprodi · Kontak.

Sambutan Kaprodi sengaja jadi **bagian kecil**, bukan fokus website. Fokus website adalah program studi, bukan perorangan.

## Isi web HIMKASI
Tentang (Visi & Misi) · Susunan Pengurus · Berita & Kegiatan (6 per tampilan + tombol **Muat Berita Lainnya**) · Kontak.

Berita bisa ditambah sendiri oleh HIMKASI: judul, tanggal, kategori, ringkasan, isi lengkap, gambar (tempel URL atau upload file), penulis.

## Gambar
Kolom gambar/foto di form admin bisa diisi dua cara:
1. Tempel URL gambar
2. Klik **Pilih file** → upload (JPG/PNG/WEBP/GIF, maks 5 MB) → file masuk folder `uploads/`

## Hosting
Upload semua file + folder `api/`, `himkasi/`, `uploads/` ke `public_html`. Pastikan PHP 7.4+ & MySQL tersedia, folder `uploads/` writable, dan gunakan HTTPS.

## Keamanan
- Password disimpan dengan `password_hash()`.
- `save.php` memaksa `id=1` untuk kaprodi/admin dan `id=2` untuk himkasi — tidak bisa saling menimpa.
- Prepared statement (PDO) dipakai di seluruh query.
- Installer akun sengaja tidak disertakan di repo publik.
