const bcrypt = require('bcrypt');
const pool = require('./db');

const CATEGORIES = [
  'Badminton',
  'Cricket Turf',
  'Football Turf',
  'Swimming',
  'Tennis',
  'Table Tennis',
];

const VENUES_DATA = [
  {
    vendorEmail: 'vendor1@multisport.com',
    category: 'Badminton',
    name: 'SmashZone Indoor Badminton Arena',
    city: 'Kochi',
    address: '42 MG Road, Ernakulam South, Kochi',
    description:
      'BWF-grade synthetic mat courts with anti-glare LED lighting, high-ceiling ventilation, pro shop, and cushioned flooring for injury-free play.',
    price_per_hour: 550,
    amenities: {
      parking: true,
      changing_rooms: true,
      drinking_water: true,
      equipment_rental: true,
      washrooms: true,
      air_conditioned: true,
    },
    images: ['/images/venues/badminton-1.png', '/images/venues/badminton-2.png'],
    review: {
      rating: 5,
      comment: 'Super clean synthetic courts and great lighting. Easy parking too!',
    },
  },
  {
    vendorEmail: 'vendor2@multisport.com',
    category: 'Badminton',
    name: 'ShuttlePro Maple Courts',
    city: 'Bengaluru',
    address: '18 100 Feet Road, Indiranagar, Bengaluru',
    description:
      'Six tournament-standard maple wood badminton courts with digital scoreboards, shower facilities, and on-site stringing service.',
    price_per_hour: 650,
    amenities: {
      parking: true,
      changing_rooms: true,
      drinking_water: true,
      washrooms: true,
      first_aid: true,
    },
    images: ['/images/venues/badminton-2.png', '/images/venues/badminton-1.png'],
    review: {
      rating: 5,
      comment: 'Best wooden courts in Indiranagar. Well maintained and punctual slots.',
    },
  },
  {
    vendorEmail: 'vendor1@multisport.com',
    category: 'Cricket Turf',
    name: 'Strikers Box Cricket & Turf',
    city: 'Kochi',
    address: 'Near Infopark Expressway, Kakkanad, Kochi',
    description:
      'Spacious 8-a-side box cricket turf with 40-foot high netting, bright stadium floodlights, bowling machine bay, and dugout seating.',
    price_per_hour: 1200,
    amenities: {
      parking: true,
      floodlights: true,
      drinking_water: true,
      equipment_rental: true,
      washrooms: true,
      dugout_seating: true,
    },
    images: ['/images/venues/cricket-1.png', '/images/venues/cricket-2.png'],
    review: {
      rating: 5,
      comment: 'Awesome night lighting and bounce on the turf. Great for corporate matches.',
    },
  },
  {
    vendorEmail: 'vendor2@multisport.com',
    category: 'Cricket Turf',
    name: 'Pavilion Nets & Turf Arena',
    city: 'Mumbai',
    address: 'Plot 14, Link Road, Andheri West, Mumbai',
    description:
      'Dual-pitch box cricket arena and 3 dedicated practice net lanes with speed-gun tracking and turf wickets.',
    price_per_hour: 1500,
    amenities: {
      parking: true,
      floodlights: true,
      changing_rooms: true,
      drinking_water: true,
      first_aid: true,
    },
    images: ['/images/venues/cricket-2.png', '/images/venues/cricket-1.png'],
    review: {
      rating: 4,
      comment: 'Great nets for evening practice. Equipment rental is very convenient.',
    },
  },
  {
    vendorEmail: 'vendor1@multisport.com',
    category: 'Football Turf',
    name: 'KickOff 5v5 & 7v7 Football Turf',
    city: 'Kochi',
    address: 'NH Bypass Service Road, Edappally, Kochi',
    description:
      'FIFA-quality shock-pad AstroTurf pitch supporting both 5v5 and 7v7 formats, complete with night floodlights, locker rooms, and cafe.',
    price_per_hour: 1400,
    amenities: {
      parking: true,
      floodlights: true,
      changing_rooms: true,
      drinking_water: true,
      washrooms: true,
      first_aid: true,
    },
    images: ['/images/venues/football-1.png', '/images/venues/football-2.png'],
    review: {
      rating: 5,
      comment: 'Soft turf with zero knee strain and bright floodlights for late games.',
    },
  },
  {
    vendorEmail: 'vendor2@multisport.com',
    category: 'Football Turf',
    name: 'GoalLine Championship Arena',
    city: 'Pune',
    address: 'Baner High Street, Baner, Pune',
    description:
      'Full-size 7-a-side artificial grass turf with covered spectator gallery, bibs/footballs included, and hydration station.',
    price_per_hour: 1600,
    amenities: {
      parking: true,
      floodlights: true,
      changing_rooms: true,
      drinking_water: true,
      equipment_rental: true,
    },
    images: ['/images/venues/football-2.png', '/images/venues/football-1.png'],
    review: {
      rating: 5,
      comment: 'Top-notch turf quality and clean washrooms.',
    },
  },
  {
    vendorEmail: 'vendor1@multisport.com',
    category: 'Swimming',
    name: 'AquaBlue Olympic Swimming Complex',
    city: 'Bengaluru',
    address: '27th Main Road, HSR Layout, Bengaluru',
    description:
      '8-lane temperature-controlled 50m pool with ozone filtration, certified lifeguards on duty, heated showers, and secure lockers.',
    price_per_hour: 450,
    amenities: {
      parking: true,
      changing_rooms: true,
      drinking_water: true,
      washrooms: true,
      lockers: true,
      lifeguard: true,
    },
    images: ['/images/venues/swimming-1.png', '/images/venues/swimming-2.png'],
    review: {
      rating: 5,
      comment: 'Crystal clear water without harsh chlorine smell. Very well maintained.',
    },
  },
  {
    vendorEmail: 'vendor2@multisport.com',
    category: 'Tennis',
    name: 'AcePoint Clay & Hard Tennis Club',
    city: 'Hyderabad',
    address: 'Road No. 12, Banjara Hills, Hyderabad',
    description:
      'ITF-standard cushioned acrylic hard courts and red clay courts with evening floodlights, ball machine rental, and player lounge.',
    price_per_hour: 800,
    amenities: {
      parking: true,
      floodlights: true,
      changing_rooms: true,
      drinking_water: true,
      equipment_rental: true,
    },
    images: ['/images/venues/tennis-1.png', '/images/venues/tennis-2.png'],
    review: {
      rating: 4,
      comment: 'Great court bounce and friendly staff. Love the clay court option.',
    },
  },
  {
    vendorEmail: 'vendor1@multisport.com',
    category: 'Table Tennis',
    name: 'SpinMaster Table Tennis Club',
    city: 'Chennai',
    address: '15 Cathedral Road, Gopalapuram, Chennai',
    description:
      'Air-conditioned indoor hall featuring 8 ITTF-approved 25mm tournament tables, anti-skid sports flooring, and robot training bay.',
    price_per_hour: 350,
    amenities: {
      parking: true,
      air_conditioned: true,
      drinking_water: true,
      equipment_rental: true,
      washrooms: true,
    },
    images: ['/images/venues/table-tennis-1.png', '/images/venues/table-tennis-2.png'],
    review: {
      rating: 5,
      comment: 'Cool AC hall, tournament tables, and great lighting with zero glare.',
    },
  },
];

const SLOT_WINDOWS = [
  ['06:00:00', '07:00:00'],
  ['07:00:00', '08:00:00'],
  ['08:00:00', '09:00:00'],
  ['17:00:00', '18:00:00'],
  ['18:00:00', '19:00:00'],
  ['19:00:00', '20:00:00'],
  ['20:00:00', '21:00:00'],
];

function queryAsync(conn, sql, params = []) {
  return new Promise((resolve, reject) => {
    conn.query(sql, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });
}

async function seedIfEmpty() {
  try {
    const existingVenueRows = await queryAsync(pool, 'SELECT name FROM venues');
    const existingNames = new Set(existingVenueRows.map((r) => r.name));
    const missingVenues = VENUES_DATA.filter((v) => !existingNames.has(v.name));
    if (missingVenues.length === 0) {
      return;
    }

    console.log(`Seeding ${missingVenues.length} missing venue(s), categories, vendors, images, and slots...`);

    // 1. Ensure sports categories exist
    for (const name of CATEGORIES) {
      await queryAsync(pool, 'INSERT IGNORE INTO sports_categories (name) VALUES (?)', [name]);
    }
    const catRows = await queryAsync(pool, 'SELECT id, name FROM sports_categories');
    const categoryMap = {};
    catRows.forEach((c) => {
      categoryMap[c.name] = c.id;
    });

    // 2. Ensure sample users exist (Admin, 2 Vendors, 1 Player)
    const passwordHash = await bcrypt.hash('Password@123', 10);
    const sampleUsers = [
      ['Admin', 'User', 'admin@multisport.com', '9000000011', passwordHash, 'ADMIN'],
      ['Apex', 'Sports', 'vendor1@multisport.com', '9000000012', passwordHash, 'VENDOR'],
      ['Metro', 'Turf', 'vendor2@multisport.com', '9000000013', passwordHash, 'VENDOR'],
      ['Manu', 'Player', 'player@multisport.com', '9000000014', passwordHash, 'USER'],
    ];

    for (const u of sampleUsers) {
      await queryAsync(
        pool,
        'INSERT IGNORE INTO users (first_name, last_name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?, ?)',
        u
      );
    }

    const userRows = await queryAsync(
      pool,
      'SELECT id, email FROM users WHERE email IN (?, ?, ?, ?)',
      sampleUsers.map((u) => u[2])
    );
    const userMap = {};
    userRows.forEach((u) => {
      userMap[u.email] = u.id;
    });

    // 3. Ensure vendor_profiles exist
    if (userMap['vendor1@multisport.com']) {
      await queryAsync(
        pool,
        'INSERT IGNORE INTO vendor_profiles (user_id, business_name, gst_number, address) VALUES (?, ?, ?, ?)',
        [userMap['vendor1@multisport.com'], 'Apex Sports Arena Pvt Ltd', '32AABCA1234D1Z5', 'MG Road, Kochi, Kerala']
      );
    }
    if (userMap['vendor2@multisport.com']) {
      await queryAsync(
        pool,
        'INSERT IGNORE INTO vendor_profiles (user_id, business_name, gst_number, address) VALUES (?, ?, ?, ?)',
        [userMap['vendor2@multisport.com'], 'Metro Turf & Courts', '29AABCM5678E1Z2', 'Indiranagar, Bengaluru, Karnataka']
      );
    }

    // 4. Insert venues, images, slots, and sample review
    const playerId = userMap['player@multisport.com'];
    const today = new Date();

    for (let vIdx = 0; vIdx < missingVenues.length; vIdx++) {
      const v = missingVenues[vIdx];
      const vendorId = userMap[v.vendorEmail];
      const categoryId = categoryMap[v.category];
      if (!vendorId || !categoryId) continue;

      const venueRes = await queryAsync(
        pool,
        `INSERT INTO venues (vendor_user_id, sport_category_id, name, city, address, description, price_per_hour, amenities, approval_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'APPROVED')`,
        [
          vendorId,
          categoryId,
          v.name,
          v.city,
          v.address,
          v.description,
          v.price_per_hour,
          JSON.stringify(v.amenities),
        ]
      );
      const venueId = venueRes.insertId;

      // Insert images
      for (let i = 0; i < v.images.length; i++) {
        await queryAsync(
          pool,
          'INSERT INTO venue_images (venue_id, image_url, is_primary) VALUES (?, ?, ?)',
          [venueId, v.images[i], i === 0 ? 1 : 0]
        );
      }

      // Insert slots for today + next 6 days
      let firstSlotId = null;
      let firstSlotDate = null;
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const d = new Date(today);
        d.setDate(today.getDate() + dayOffset);
        const dateStr = d.toISOString().split('T')[0];

        for (const [startTime, endTime] of SLOT_WINDOWS) {
          const slotRes = await queryAsync(
            pool,
            'INSERT IGNORE INTO slots (venue_id, date, start_time, end_time, is_available) VALUES (?, ?, ?, ?, 1)',
            [venueId, dateStr, startTime, endTime]
          );
          if (!firstSlotId && slotRes.insertId) {
            firstSlotId = slotRes.insertId;
            firstSlotDate = dateStr;
          }
        }
      }

      // Insert a sample confirmed booking & review
      if (playerId && firstSlotId && v.review) {
        const bookingNum = `BK-SEED-${venueId}-${Date.now().toString().slice(-4)}`;
        const bookingRes = await queryAsync(
          pool,
          `INSERT INTO bookings (booking_number, user_id, venue_id, slot_id, booking_date, total_amount, status, payment_status, payment_reference)
           VALUES (?, ?, ?, ?, ?, ?, 'CONFIRMED', 'PAID', ?)`,
          [bookingNum, playerId, venueId, firstSlotId, firstSlotDate, v.price_per_hour, `PAY-SEED-${venueId}`]
        );
        await queryAsync(
          pool,
          'INSERT INTO reviews (booking_id, user_id, venue_id, rating, comment) VALUES (?, ?, ?, ?, ?)',
          [bookingRes.insertId, playerId, venueId, v.review.rating, v.review.comment]
        );
      }
    }

    console.log(`Seeded ${missingVenues.length} venues with images, slots, and reviews successfully.`);
  } catch (err) {
    console.error('Auto-seed error (non-fatal):', err.message);
  }
}

module.exports = { seedIfEmpty };
