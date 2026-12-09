# Web Kaprodi — Politeknik Prasetiya Mandiri (PHP + MySQL)

Landing page kaprodi + halaman admin berbasis **PHP + MySQL / phpMyAdmin**.
Kaprodi & admin kampus mengubah data lewat form, **tanpa edit kode**.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Web publik (data diambil dari MySQL lewat API) |
| `admin.php` | Halaman login + form edit data |
| `config.js` | Pengaturan API + data default cadangan |
| `app.js` | Mesin pengisi halaman |
| `config.php` | **Kredensial database MySQL (WAJIB diisi)** |
| `db.php` | Koneksi PDO bersama |
| `database.sql` | Struktur tabel, diimpor via phpMyAdmin |
| `api/` | Endpoint: `get.php`, `login.php`, `logout.php`, `me.php`, `save.php`, `password.php`, `upload.php` |
| `uploads/` | Tempat gambar berita yang diunggah dari form |
| `logo-prasetiya.png`, `favicon.png` | Aset identitas kampus |

## Alur

```
Pengunjung → index.html → api/get.php → MySQL → tampil (tanpa login)
Kaprodi/admin → admin.php → login → form → api/save.php → MySQL → web berubah
```

## Langkah setup

### 1. Buat database di cPanel / hosting
- Buat database MySQL, misalnya `ppm_kaprodi`
- Buat user database & password, lalu berikan hak **ALL PRIVILEGES** ke database itu

### 2. Impor struktur tabel
- Buka **phpMyAdmin** → pilih database → tab **SQL**
- Paste seluruh isi `database.sql` → **Go**
- Akan terbentuk 2 tabel: `kaprodi_content` dan `admin_users`

### 3. Isi kredensial di `config.php`
```php
return [
    'host'    => 'localhost',
    'dbname'  => 'ppm_kaprodi',      // nama database
    'user'    => 'user_db',          // user database
    'pass'    => 'password_db',      // password database
    'charset' => 'utf8mb4'
];
```

### 4. Buat akun Kaprodi & admin
File installer **sengaja tidak disertakan di repo publik** demi keamanan. Buat akun lewat **phpMyAdmin → tabel `admin_users` → Insert**:

- `nama`: nama Kaprodi / admin / HIMKASI
- `email`: email resmi
- `password_hash`: **hash password**, bukan password teks biasa. Caranya:
  - Di terminal PHP: `php -r "echo password_hash('PASSWORD_ANDA', PASSWORD_DEFAULT);"` lalu salin hasilnya ke kolom ini
  - Atau lewat script PHP: `$hash = password_hash('PASSWORD_ANDA', PASSWORD_DEFAULT);`
- `role`: `kaprodi` | `admin` | `himkasi`

Contoh role:
- `kaprodi` → bisa edit semua data
- `himkasi` → **hanya** bisa edit berita
- `admin` → bisa edit semua data

Ulangi untuk akun Kaprodi, admin kampus, dan HIMKASI.

### 5. Pakai
- Buka `admin.php` → login → isi data di 8 tab (termasuk Prospek Karier) → **Simpan Perubahan**
- Buka `index.html` → data langsung berubah

**Mode preview:** sebelum database dikonfigurasi, `index.html` tetap tampil memakai `DEFAULT_DATA` di `config.js`. Jadi web tidak akan blank.

## Pembagian tugas (penting)

| Pihak | Yang dilakukan |
|---|---|
| **Pembuat sistem** | Pasang file ke hosting, buat database, isi `config.php`, buat akun awal lewat phpMyAdmin |
| **Kaprodi** | Login di `admin.php`, mengubah seluruh data prodi lewat 8 tab, menyimpan, dan mengganti kata sandinya sendiri di menu **Pengaturan Akun** |
| **Admin kampus** | Membuat/menonaktifkan akun di `admin_users` (boleh lewat phpMyAdmin) |
| **HIMKASI** | Login dengan role `himkasi`, hanya melihat tab **Berita HIMKASI**, menambah/mengubah berita & kegiatan sendiri |

Jadi setelah diserahkan, **pembuat sistem tidak perlu mengisi atau mengubah data lagi**.

## Panduan singkat untuk Kaprodi
1. Buka `https://domainkamu/admin.php`
2. Masukkan email & kata sandi yang diberikan admin kampus
3. Pilih tab yang ingin diubah (Identitas, Sambutan, Profil, Prospek Karier, Visi & Misi, Program, Publikasi, Kontak)
4. Isi data → klik **Simpan Perubahan**
5. Buka halaman utama untuk melihat hasilnya
6. Untuk mengganti kata sandi: scroll ke bawah → **Pengaturan Akun**

### Panduan HIMKASI
1. Login di `admin.php` dengan akun role `himkasi`
2. Hanya tab **Berita HIMKASI** yang muncul
3. Klik **+ Tambah** untuk membuat berita baru: judul, tanggal, kategori, ringkasan, isi lengkap, gambar (opsional), penulis
4. Gambar bisa diisi dua cara: **tempel URL gambar** atau **klik "Pilih file"** untuk upload dari komputer (JPG/PNG/WEBP/GIF, maks 5 MB). File tersimpan di folder `uploads/`
5. Klik **Simpan Perubahan** → berita langsung tampil di halaman utama bagian **Berita & Kegiatan HIMKASI**
6. Klik berita di web untuk membaca isi lengkapnya

Catatan: akun `himkasi` **tidak bisa** mengubah data kaprodi — endpoint `save.php` hanya menyimpan bagian `berita` untuk role ini.

## Foto kaprodi
Taruh file foto (misal `foto-kaprodi.jpg`) di folder yang sama, lalu di tab **Identitas** isi kolom `URL / path foto formal` dengan `./foto-kaprodi.jpg`. Bisa juga pakai URL gambar lengkap.

## Hosting
Upload **semua file dan folder `api/`** ke `public_html` (cPanel) atau hosting PHP apa pun.
- Web: `https://domainkamu/`
- Admin: `https://domainkamu/admin.php`

Pastikan hosting mendukung **PHP 7.4+** dan **MySQL** (umumnya tersedia di shared hosting).

## Keamanan
- Kata sandi disimpan dengan `password_hash()` (bukan teks biasa).
- Endpoint `save.php` hanya bisa diakses setelah login (session PHP).
- Query memakai prepared statement (PDO).
- File installer sengaja tidak disertakan di repo publik.
- Batasi akses folder `api/` jika diperlukan, dan gunakan HTTPS.
