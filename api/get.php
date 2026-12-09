<?php
/* Endpoint publik: dibaca oleh halaman utama (index.html) */
require __DIR__ . '/../db.php';

header('Access-Control-Allow-Origin: *');

try {
    $stmt = db()->prepare('SELECT data, updated_at FROM kaprodi_content WHERE id = 1 LIMIT 1');
    $stmt->execute();
    $row = $stmt->fetch();

    $data = ($row && $row['data']) ? json_decode($row['data'], true) : null;
    if (!is_array($data)) $data = [];

    json_out([
        'ok' => true,
        'data' => $data,
        'updated_at' => $row['updated_at'] ?? null
    ]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Kesalahan database: ' . $e->getMessage()], 500);
}
