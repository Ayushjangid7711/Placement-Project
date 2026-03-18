-- ============================================
-- BVICAM Placement Module - MySQL Setup Script
-- Run this in MySQL Workbench before starting
-- ============================================

-- Create database
CREATE DATABASE IF NOT EXISTS bvicam_placement CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bvicam_placement;

-- =====================
-- Seed: Default Admin
-- (password: admin@123)
-- BCrypt hash of "admin@123"
-- =====================
INSERT IGNORE INTO users (username, password, email, role, is_active, created_at)
VALUES (
    'admin',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh1y',
    'admin@bvicam.ac.in',
    'ADMIN',
    true,
    NOW()
);

-- =====================
-- Seed: Sample Student
-- (password: student@123)
-- =====================
INSERT IGNORE INTO users (username, password, email, role, is_active, created_at)
VALUES (
    'student_01416',
    '$2a$10$5mJAg3L0F9xJeqUJr4TqGuGwTXI2IxqxFOl.MvR4nXyGl4bTOjLSG',
    'ayush@bvicam.in',
    'STUDENT',
    true,
    NOW()
);

-- Note: JPA with ddl-auto=update will auto-create tables from entities
-- These inserts run after tables exist

-- =====================
-- Useful Queries
-- =====================

-- View all users:
-- SELECT * FROM users;

-- View all students:
-- SELECT s.*, u.username FROM students s JOIN users u ON s.user_id = u.id;

-- View all companies:
-- SELECT * FROM companies;

-- Placement stats:
-- SELECT placement_status, COUNT(*) FROM students GROUP BY placement_status;
