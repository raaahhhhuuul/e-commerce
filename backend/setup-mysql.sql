-- MySQL Database Setup for DataMart E-commerce
-- Run this script to create the database

-- Create database
CREATE DATABASE IF NOT EXISTS datamart_ecommerce CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE datamart_ecommerce;

-- Grant privileges (adjust username/password as needed)
-- GRANT ALL PRIVILEGES ON datamart_ecommerce.* TO 'root'@'localhost';
-- FLUSH PRIVILEGES;

-- Show databases
SHOW DATABASES;

-- The tables will be created automatically by Sequelize when you run the seed script
-- This script just ensures the database exists

SELECT 'Database setup complete! Run "npm run seed" to create tables and populate data.' AS message;
