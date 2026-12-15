<?php
/* Endpoint publik: id=1 data prodi, id=2 data HIMKASI */
require __DIR__ . '/../db.php';

header('Access-Control-Allow-Origin: *');

$id = isset($_GET['id']) ? (int)$_GET['id'] : 1;
if (!in_array($id, [1, 2], true)) $id = 1;

try {
    $stmt = db()->prepare('SELECT data, updated_at FROM kaprodi_content WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $row = $stmt->fetch();

    $data = ($row && $row['data']) ? json_decode($row['data'], true) : null;
    if (!is_array($data)) $data = [];

    json_out(['ok' => true, 'id' => $id, 'data' => $data, 'updated_at' => $row['updated_at'] ?? null]);
} catch (Throwable $e) {
    json_out(['ok' => false, 'error' => 'Kesalahan database: ' . $e->getMessage()], 500);
}
