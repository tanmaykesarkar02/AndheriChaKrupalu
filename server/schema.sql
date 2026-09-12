-- Run this in MySQL Workbench (File > Open SQL Script, or paste into a query tab and execute)

CREATE DATABASE IF NOT EXISTS andherichakrupalu
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE andherichakrupalu;

CREATE TABLE IF NOT EXISTS subscribers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  is_active TINYINT(1) DEFAULT 1
);

-- Every email address submitted through the "Subscribe to Our Newsletter"
-- form on the website lands in this table. When you want to send an
-- update, the server script reads every row where is_active = 1 and
-- emails them all.
