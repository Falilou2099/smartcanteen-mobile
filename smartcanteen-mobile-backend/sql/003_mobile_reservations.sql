-- SmartCanteen Mobile Backend
-- 003_mobile_reservations.sql
-- Reservations

SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS `reservations` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ulid` CHAR(26) NOT NULL,
  `mobile_user_id` BIGINT UNSIGNED NOT NULL,
  `slot_id` BIGINT UNSIGNED NOT NULL,
  `menu_option_id` BIGINT UNSIGNED NOT NULL,
  `status` VARCHAR(20) NOT NULL DEFAULT 'confirmed',
  `note` TEXT NULL,
  `cancelled_at` DATETIME NULL,
  `cancellation_reason` VARCHAR(100) NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_reservations_ulid` (`ulid`),
  UNIQUE KEY `uq_reservations_user_slot` (`mobile_user_id`, `slot_id`),
  KEY `idx_reservations_slot_status` (`slot_id`, `status`),
  KEY `idx_reservations_user_status` (`mobile_user_id`, `status`),
  CONSTRAINT `fk_reservations_mobile_user`
    FOREIGN KEY (`mobile_user_id`) REFERENCES `mobile_users` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_reservations_slot`
    FOREIGN KEY (`slot_id`) REFERENCES `service_slots` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_reservations_menu_option`
    FOREIGN KEY (`menu_option_id`) REFERENCES `menu_options` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

