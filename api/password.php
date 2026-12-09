<?php
/* Ubah kata sandi akun yang sedang login (dipakai Kaprodi sendiri) */
session_start();
require __DIR__ . '/../db.php';

if (empty($_SESSION['admin_id'])) {
    json_out(['ok' => false, 'error' => 'Sesi berakhir. Silakan login kembali.'], 401);
}

$body = json_decode(file_get_contents('php://input'), true);
$old  = $body['old'] ?? '';
$new  = $body['new'] ?? '';
$confirm = $body['confirm'] ?? '';

if ($old === '' || $new === '') {
    json_out(['ok' => false, 'error' => 'Semua kolom wajib diisi.'], 400);
}
if ($new !== $confirm) {
    json_out(['ok' => false, 'error' => 'Kata sandi baru dan konfirmasi tidak sama.'], 400);
}
if (strlen($new) < 6) {
    json_out(['ok' => false, 'error' => 'Kata sandi baru minimal 6 karakter.'], 400);
}

try {
    $stmt = db()->prepare('SELECT password_hash FROM admin_users WHERE id = ? LIMIT 1');
    $stmt->execute([$_SESSION['admin_id']]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($old, $user['password_hash'])) {
        json_out(['ok' => false, 'error' => 'Kata sandi lama salah.'], 401);
    }

    $hash = password_hash($new, PASSWORD_DEFAULT);
    $stmt = db()->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
    $stmt->execute([$hash, $_SESSION['admin_id']]);

    json_out(['ok' => true]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Gagal mengubah kata sandi: ' . $e->getMessage()], 500);
}
