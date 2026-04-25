-- SmartCanteen Mobile Backend
-- 002_mobile_catalog.sql
-- Service slots + menu options

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `service_slots` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `site_id` BIGINT UNSIGNED NOT NULL,
  `service_date` DATE NOT NULL,
  `meal_period` VARCHAR(20) NOT NULL,
  `starts_at` DATETIME NOT NULL,
  `ends_at` DATETIME NOT NULL,
  `cutoff_at` DATETIME NOT NULL,
  `capacity` INT NOT NULL,
  `is_open` TINYINT(1) NOT NULL DEFAULT 1,
  `notes` TEXT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_service_slots_ulid` (`ulid`),
  KEY `idx_service_slots_site_date` (`site_id`, `service_date`),
  KEY `idx_service_slots_starts_at` (`starts_at`),
  CONSTRAINT `fk_service_slots_site`
    FOREIGN KEY (`site_id`) REFERENCES `canteen_sites` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `menu_options` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `slot_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `is_vegetarian` TINYINT(1) NOT NULL DEFAULT 0,
  `is_vegan` TINYINT(1) NOT NULL DEFAULT 0,
  `allergens` JSON NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 1,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_menu_options_ulid` (`ulid`),
  KEY `idx_menu_options_slot` (`slot_id`),
  KEY `idx_menu_options_active` (`is_active`),
  CONSTRAINT `fk_menu_options_slot`
    FOREIGN KEY (`slot_id`) REFERENCES `service_slots` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

