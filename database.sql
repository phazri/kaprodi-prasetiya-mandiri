-- ============================================================================
-- STRUKTUR DATABASE WEB KAPRODI (MySQL / MariaDB)
-- Cara: buka phpMyAdmin → pilih database → tab SQL → paste → Go
-- ============================================================================

-- Data konten kaprodi (disimpan sebagai JSON dalam satu baris)
CREATE TABLE IF NOT EXISTS `kaprodi_content` (
  `id` INT NOT NULL,
  `data` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kaprodi_content` (`id`, `data`) VALUES (1, '{}'), (2, '{}')
ON DUPLICATE KEY UPDATE `id` = `id`;

-- Akun yang boleh login ke halaman admin (Kaprodi + admin kampus)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('kaprodi','admin','himkasi') NOT NULL DEFAULT 'kaprodi',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
