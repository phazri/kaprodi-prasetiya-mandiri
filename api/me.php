<?php
session_start();
require __DIR__ . '/../db.php';

if (empty($_SESSION['admin_id'])) {
    json_out(['ok' => false, 'loggedIn' => false]);
}
json_out([
    'ok' => true,
    'loggedIn' => true,
    'nama' => $_SESSION['admin_nama'] ?? '',
    'role' => $_SESSION['admin_role'] ?? ''
]);
