<?php
/* Endpoint tulis: id=1 (prodi) untuk kaprodi/admin, id=2 (HIMKASI) untuk role himkasi */
session_start();
require __DIR__ . '/../db.php';

if (empty($_SESSION['admin_id'])) {
    json_out(['ok' => false, 'error' => 'Sesi berakhir. Silakan login kembali.'], 401);
}

$body = json_decode(file_get_contents('php://input'), true);
if (!is_array($body) || !isset($body['data']) || !is_array($body['data'])) {
    json_out(['ok' => false, 'error' => 'Format data tidak valid.'], 400);
}

$role = $_SESSION['admin_role'] ?? '';
$id = ($role === 'himkasi') ? 2 : 1;

try {
    $json = json_encode($body['data'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        json_out(['ok' => false, 'error' => 'Gagal mengencode data.'], 400);
    }

    $stmt = db()->prepare('INSERT INTO kaprodi_content (id, data) VALUES (?, ?)
                           ON DUPLICATE KEY UPDATE data = VALUES(data)');
    $stmt->execute([$id, $json]);

    json_out(['ok' => true, 'id' => $id, 'updated_at' => date('c')]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Gagal menyimpan: ' . $e->getMessage()], 500);
}
