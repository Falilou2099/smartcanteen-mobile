-- SmartCanteen Mobile Backend
-- 001_mobile_core.sql
-- Core tenancy + mobile auth tables

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `organizations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'active',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_organizations_ulid` (`ulid`),
  UNIQUE KEY `uq_organizations_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `canteen_sites` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `organization_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(100) NOT NULL,
  `timezone` VARCHAR(50) NOT NULL DEFAULT 'Europe/Paris',
  `reservation_cutoff_minutes` INT NOT NULL DEFAULT 60,
  `canteen_code_hash` CHAR(64) NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_canteen_sites_ulid` (`ulid`),
  UNIQUE KEY `uq_canteen_sites_slug` (`slug`),
  UNIQUE KEY `uq_canteen_sites_code_hash` (`canteen_code_hash`),
  KEY `idx_canteen_sites_organization` (`organization_id`),
  CONSTRAINT `fk_canteen_sites_organization`
    FOREIGN KEY (`organization_id`) REFERENCES `organizations` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `mobile_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `site_id` BIGINT UNSIGNED NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `hashed_password` VARCHAR(255) NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'active',
  `diet_preference` VARCHAR(50) NULL,
  `allergies` JSON NOT NULL,
  `last_login_at` DATETIME NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_mobile_users_ulid` (`ulid`),
  UNIQUE KEY `uq_mobile_users_email` (`email`),
  KEY `idx_mobile_users_site` (`site_id`),
  KEY `idx_mobile_users_status` (`status`),
  CONSTRAINT `fk_mobile_users_site`
    FOREIGN KEY (`site_id`) REFERENCES `canteen_sites` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `mobile_refresh_tokens` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `mobile_user_id` BIGINT UNSIGNED NOT NULL,
  `token_hash` CHAR(64) NOT NULL,
  `expires_at` DATETIME NOT NULL,
  `revoked` TINYINT(1) NOT NULL DEFAULT 0,
  `user_agent` TEXT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_mobile_refresh_tokens_hash` (`token_hash`),
  KEY `idx_mobile_refresh_tokens_user` (`mobile_user_id`),
  CONSTRAINT `fk_mobile_refresh_tokens_user`
    FOREIGN KEY (`mobile_user_id`) REFERENCES `mobile_users` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

