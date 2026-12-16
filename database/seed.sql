-- Run after the schema, inside the same database
-- Default password for seeded accounts (when using seed.sql directly): secret
-- (When auto-seeded by backend startup via seedData.js, default password is: Password@123)

INSERT IGNORE INTO sports_categories (name) VALUES
  ('Badminton'),
  ('Cricket Turf'),
  ('Football Turf'),
  ('Swimming'),
  ('Tennis'),
  ('Table Tennis');

-- Sample Admin, Vendors, and Player
INSERT IGNORE INTO users (first_name, last_name, email, phone, password_hash, role) VALUES
  ('Admin', 'User', 'admin@multisport.com', '9000000001', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'ADMIN'),
  ('Apex', 'Sports', 'vendor1@multisport.com', '9876543210', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'VENDOR'),
  ('Metro', 'Turf', 'vendor2@multisport.com', '9876543211', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'VENDOR'),
  ('Manu', 'Player', 'player@multisport.com', '9876543212', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'USER');

INSERT IGNORE INTO vendor_profiles (user_id, business_name, gst_number, address)
SELECT id, 'Apex Sports Arena Pvt Ltd', '32AABCA1234D1Z5', 'MG Road, Kochi, Kerala'
FROM users WHERE email = 'vendor1@multisport.com';

INSERT IGNORE INTO vendor_profiles (user_id, business_name, gst_number, address)
SELECT id, 'Metro Turf & Courts', '29AABCM5678E1Z2', 'Indiranagar, Bengaluru, Karnataka'
FROM users WHERE email = 'vendor2@multisport.com';

-- Seed 9 Approved Venues across all 6 sports
INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'SmashZone Indoor Badminton Arena', 'Kochi', '42 MG Road, Ernakulam South, Kochi',
       'BWF-grade synthetic mat courts with anti-glare LED lighting, high-ceiling ventilation, pro shop, and cushioned flooring for injury-free play.',
       550.00, '{"parking":true,"changing_rooms":true,"drinking_water":true,"equipment_rental":true,"washrooms":true,"air_conditioned":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor1@multisport.com' AND sc.name = 'Badminton'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'SmashZone Indoor Badminton Arena');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'ShuttlePro Maple Courts', 'Bengaluru', '18 100 Feet Road, Indiranagar, Bengaluru',
       'Six tournament-standard maple wood badminton courts with digital scoreboards, shower facilities, and on-site stringing service.',
       650.00, '{"parking":true,"changing_rooms":true,"drinking_water":true,"washrooms":true,"first_aid":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor2@multisport.com' AND sc.name = 'Badminton'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'ShuttlePro Maple Courts');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'Strikers Box Cricket & Turf', 'Kochi', 'Near Infopark Expressway, Kakkanad, Kochi',
       'Spacious 8-a-side box cricket turf with 40-foot high netting, bright stadium floodlights, bowling machine bay, and dugout seating.',
       1200.00, '{"parking":true,"floodlights":true,"drinking_water":true,"equipment_rental":true,"washrooms":true,"dugout_seating":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor1@multisport.com' AND sc.name = 'Cricket Turf'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'Strikers Box Cricket & Turf');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'Pavilion Nets & Turf Arena', 'Mumbai', 'Plot 14, Link Road, Andheri West, Mumbai',
       'Dual-pitch box cricket arena and 3 dedicated practice net lanes with speed-gun tracking and turf wickets.',
       1500.00, '{"parking":true,"floodlights":true,"changing_rooms":true,"drinking_water":true,"first_aid":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor2@multisport.com' AND sc.name = 'Cricket Turf'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'Pavilion Nets & Turf Arena');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'KickOff 5v5 & 7v7 Football Turf', 'Kochi', 'NH Bypass Service Road, Edappally, Kochi',
       'FIFA-quality shock-pad AstroTurf pitch supporting both 5v5 and 7v7 formats, complete with night floodlights, locker rooms, and cafe.',
       1400.00, '{"parking":true,"floodlights":true,"changing_rooms":true,"drinking_water":true,"washrooms":true,"first_aid":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor1@multisport.com' AND sc.name = 'Football Turf'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'KickOff 5v5 & 7v7 Football Turf');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'GoalLine Championship Arena', 'Pune', 'Baner High Street, Baner, Pune',
       'Full-size 7-a-side artificial grass turf with covered spectator gallery, bibs/footballs included, and hydration station.',
       1600.00, '{"parking":true,"floodlights":true,"changing_rooms":true,"drinking_water":true,"equipment_rental":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor2@multisport.com' AND sc.name = 'Football Turf'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'GoalLine Championship Arena');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'AquaBlue Olympic Swimming Complex', 'Bengaluru', '27th Main Road, HSR Layout, Bengaluru',
       '8-lane temperature-controlled 50m pool with ozone filtration, certified lifeguards on duty, heated showers, and secure lockers.',
       450.00, '{"parking":true,"changing_rooms":true,"drinking_water":true,"washrooms":true,"lockers":true,"lifeguard":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor1@multisport.com' AND sc.name = 'Swimming'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'AquaBlue Olympic Swimming Complex');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'AcePoint Clay & Hard Tennis Club', 'Hyderabad', 'Road No. 12, Banjara Hills, Hyderabad',
       'ITF-standard cushioned acrylic hard courts and red clay courts with evening floodlights, ball machine rental, and player lounge.',
       800.00, '{"parking":true,"floodlights":true,"changing_rooms":true,"drinking_water":true,"equipment_rental":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor2@multisport.com' AND sc.name = 'Tennis'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'AcePoint Clay & Hard Tennis Club');

INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
SELECT u.id, sc.id, 'SpinMaster Table Tennis Club', 'Chennai', '15 Cathedral Road, Gopalapuram, Chennai',
       'Air-conditioned indoor hall featuring 8 ITTF-approved 25mm tournament tables, anti-skid sports flooring, and robot training bay.',
       350.00, '{"parking":true,"air_conditioned":true,"drinking_water":true,"equipment_rental":true,"washrooms":true}', 'APPROVED'
FROM users u, sports_categories sc
WHERE u.email = 'vendor1@multisport.com' AND sc.name = 'Table Tennis'
  AND NOT EXISTS (SELECT 1 FROM venues WHERE name = 'SpinMaster Table Tennis Club');

-- Seed Venue Images (2 per venue)
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/badminton-1.png', 1 FROM venues v WHERE v.name = 'SmashZone Indoor Badminton Arena'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/badminton-2.png', 0 FROM venues v WHERE v.name = 'SmashZone Indoor Badminton Arena'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/badminton-2.png', 1 FROM venues v WHERE v.name = 'ShuttlePro Maple Courts'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/badminton-1.png', 0 FROM venues v WHERE v.name = 'ShuttlePro Maple Courts'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/cricket-1.png', 1 FROM venues v WHERE v.name = 'Strikers Box Cricket & Turf'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/cricket-2.png', 0 FROM venues v WHERE v.name = 'Strikers Box Cricket & Turf'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/cricket-2.png', 1 FROM venues v WHERE v.name = 'Pavilion Nets & Turf Arena'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/cricket-1.png', 0 FROM venues v WHERE v.name = 'Pavilion Nets & Turf Arena'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/football-1.png', 1 FROM venues v WHERE v.name = 'KickOff 5v5 & 7v7 Football Turf'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/football-2.png', 0 FROM venues v WHERE v.name = 'KickOff 5v5 & 7v7 Football Turf'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/football-2.png', 1 FROM venues v WHERE v.name = 'GoalLine Championship Arena'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/football-1.png', 0 FROM venues v WHERE v.name = 'GoalLine Championship Arena'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/swimming-1.png', 1 FROM venues v WHERE v.name = 'AquaBlue Olympic Swimming Complex'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/swimming-2.png', 0 FROM venues v WHERE v.name = 'AquaBlue Olympic Swimming Complex'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/tennis-1.png', 1 FROM venues v WHERE v.name = 'AcePoint Clay & Hard Tennis Club'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/tennis-2.png', 0 FROM venues v WHERE v.name = 'AcePoint Clay & Hard Tennis Club'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/table-tennis-1.png', 1 FROM venues v WHERE v.name = 'SpinMaster Table Tennis Club'
  AND NOT EXISTS (SELECT 1 FROM venue_images WHERE venue_id = v.id);
INSERT INTO venue_images (venue_id, image_url, is_primary)
SELECT v.id, '/images/venues/table-tennis-2.png', 0 FROM venues v WHERE v.name = 'SpinMaster Table Tennis Club'
  AND (SELECT COUNT(*) FROM venue_images WHERE venue_id = v.id) < 2;

-- Seed Slots for today and next 3 days across all venues
INSERT IGNORE INTO slots (venue_id, date, start_time, end_time, is_available)
SELECT v.id, DATE_ADD(CURDATE(), INTERVAL d.n DAY), t.s, t.e, 1
FROM venues v
CROSS JOIN (SELECT 0 AS n UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5 UNION SELECT 6) d
CROSS JOIN (
  SELECT '06:00:00' AS s, '07:00:00' AS e UNION ALL
  SELECT '07:00:00', '08:00:00' UNION ALL
  SELECT '08:00:00', '09:00:00' UNION ALL
  SELECT '17:00:00', '18:00:00' UNION ALL
  SELECT '18:00:00', '19:00:00' UNION ALL
  SELECT '19:00:00', '20:00:00' UNION ALL
  SELECT '20:00:00', '21:00:00'
) t;

-- Only for the optional Java finance service:
CREATE DATABASE IF NOT EXISTS db_finance;
CREATE TABLE IF NOT EXISTS db_finance.transactions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, amount DOUBLE, type VARCHAR(255),
  description VARCHAR(255), created_at DATETIME(6));
