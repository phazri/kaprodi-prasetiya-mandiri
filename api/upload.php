<?php
/* Upload gambar berita (bisa dipakai Kaprodi, Admin, dan HIMKASI) */
session_start();
require __DIR__ . '/../db.php';

if (empty($_SESSION['admin_id'])) {
    json_out(['ok' => false, 'error' => 'Sesi berakhir. Silakan login kembali.'], 401);
}

if (!isset($_FILES['gambar']) || $_FILES['gambar']['error'] !== UPLOAD_ERR_OK) {
    json_out(['ok' => false, 'error' => 'Tidak ada file yang diunggah.'], 400);
}

$file = $_FILES['gambar'];
$maks = 5 * 1024 * 1024; // 5 MB
if ($file['size'] > $maks) {
    json_out(['ok' => false, 'error' => 'Ukuran gambar maksimal 5 MB.'], 400);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->file($file['tmp_name']);
$daftar = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];
if (!isset($daftar[$mime])) {
    json_out(['ok' => false, 'error' => 'Format harus JPG, PNG, WEBP, atau GIF.'], 400);
}

$folder = __DIR__ . '/../uploads/';
if (!is_dir($folder)) {
    mkdir($folder, 0755, true);
}

$nama = date('Ymd_His') . '_' . bin2hex(random_bytes(6)) . '.' . $daftar[$mime];
if (!move_uploaded_file($file['tmp_name'], $folder . $nama)) {
    json_out(['ok' => false, 'error' => 'Gagal menyimpan file ke server.'], 500);
}

json_out(['ok' => true, 'path' => 'uploads/' . $nama, 'nama' => $nama]);
