<?php
/* Endpoint tulis: hanya untuk admin yang sudah login */
session_start();
require __DIR__ . '/../db.php';

if (empty($_SESSION['admin_id'])) {
    json_out(['ok' => false, 'error' => 'Sesi berakhir. Silakan login kembali.'], 401);
}

$raw  = file_get_contents('php://input');
$body = json_decode($raw, true);

if (!is_array($body) || !isset($body['data']) || !is_array($body['data'])) {
    json_out(['ok' => false, 'error' => 'Format data tidak valid.'], 400);
}

try {
    $payload = $body['data'];

    // Role HIMKASI hanya boleh mengubah bagian berita, tidak data kaprodi
    if (($_SESSION['admin_role'] ?? '') === 'himkasi') {
        $current = db()->prepare('SELECT data FROM kaprodi_content WHERE id = 1 LIMIT 1');
        $current->execute();
        $row = $current->fetch();
        $existing = ($row && $row['data']) ? json_decode($row['data'], true) : [];
        if (!is_array($existing)) $existing = [];
        $existing['berita'] = isset($payload['berita']) && is_array($payload['berita']) ? $payload['berita'] : [];
        $payload = $existing;
    }

    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        json_out(['ok' => false, 'error' => 'Gagal mengencode data.'], 400);
    }

    $stmt = db()->prepare('INSERT INTO kaprodi_content (id, data) VALUES (1, ?)
                           ON DUPLICATE KEY UPDATE data = VALUES(data)');
    $stmt->execute([$json]);

    json_out(['ok' => true, 'updated_at' => date('c')]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Gagal menyimpan: ' . $e->getMessage()], 500);
}
