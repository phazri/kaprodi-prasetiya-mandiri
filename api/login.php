<?php
session_start();
require __DIR__ . '/../db.php';

$raw  = file_get_contents('php://input');
$body = json_decode($raw, true);
$email = trim($body['email'] ?? '');
$pass  = $body['password'] ?? '';

if ($email === '' || $pass === '') {
    json_out(['ok' => false, 'error' => 'Email dan kata sandi wajib diisi.'], 400);
}

try {
    $stmt = db()->prepare('SELECT id, nama, email, password_hash, role FROM admin_users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($pass, $user['password_hash'])) {
        json_out(['ok' => false, 'error' => 'Email atau kata sandi salah.'], 401);
    }

    session_regenerate_id(true);
    $_SESSION['admin_id']   = (int)$user['id'];
    $_SESSION['admin_nama'] = $user['nama'];
    $_SESSION['admin_role'] = $user['role'];

    json_out(['ok' => true, 'nama' => $user['nama'], 'role' => $user['role']]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Kesalahan database: ' . $e->getMessage()], 500);
}
