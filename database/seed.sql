-- Run after the schema, inside the same database
INSERT IGNORE INTO sports_categories (name) VALUES ('Badminton'),('Cricket Turf'),('Football Turf'),('Swimming'),('Tennis'),('Table Tennis');
-- To make an admin: sign up as a normal user, then run:
-- UPDATE users SET role='ADMIN' WHERE email='you@example.com';
-- Only for the optional Java finance service:
CREATE DATABASE IF NOT EXISTS db_finance;
CREATE TABLE IF NOT EXISTS db_finance.transactions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, amount DOUBLE, type VARCHAR(255),
  description VARCHAR(255), created_at DATETIME(6));
