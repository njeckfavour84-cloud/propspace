require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Property = require('./models/Property');

const users = [
  {
    username: 'nkengderick',
    email: 'nkengbderick@gmail.com',
    password: 'Nkeng21%',
    phone: '+237 670 123 456',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    username: 'weriwohnaomi',
    email: 'weriwohnaomi@gmail.com',
    password: 'Werina.com',
    phone: '+237 681 987 654',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face',
  },
];

const getProperties = (user1Id, user2Id) => [

  // ── USER 1 PROPERTIES ──────────────────────────────────────────────
  {
    title: 'Modern Apartment in Buea Town',
    description: 'A beautifully furnished 3-bedroom apartment in the heart of Buea Town. Close to the university, banks, and market. Enjoy breathtaking views of Mount Cameroon from the living room. 24/7 security and borehole water supply.',
    price: 120000,
    city: 'Buea',
    country: 'Cameroon',
    type: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },
  {
    title: 'Spacious Family House in Molyko',
    description: 'Large 4-bedroom family house located in the quiet Molyko neighbourhood of Buea. Has a compound, garden, and parking space for 2 cars. Close to UB campus and shopping centres. Ideal for families and professionals.',
    price: 250000,
    city: 'Buea',
    country: 'Cameroon',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },
  {
    title: 'Cosy Studio Near Mile 17',
    description: 'Compact and fully furnished studio apartment near Mile 17 motor park. Perfect for a single professional or student. Includes a kitchenette, AC, and reliable electricity connection.',
    price: 45000,
    city: 'Buea',
    country: 'Cameroon',
    type: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },
  {
    title: 'Beachfront Apartment in Limbe',
    description: 'Stunning 2-bedroom apartment directly on the Limbe waterfront. Wake up to ocean views every morning. Walking distance to Limbe Botanic Garden and Down Beach. A rare find on the coast.',
    price: 180000,
    city: 'Limbe',
    country: 'Cameroon',
    type: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },
  {
    title: 'Executive House in Limbe Bota',
    description: 'Fully tiled 5-bedroom executive residence in the upscale Bota area of Limbe. Features a swimming pool, generator house, DSTV, and a large servant quarters. Gated and guarded compound.',
    price: 550000,
    city: 'Limbe',
    country: 'Cameroon',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },
  {
    title: 'Budget Studio in Tiko',
    description: 'Affordable self-contained studio in Tiko town. Suitable for workers at the Tiko Free Trade Zone or airport staff. Tiled floors, indoor bathroom, and secure neighbourhood.',
    price: 30000,
    city: 'Tiko',
    country: 'Cameroon',
    type: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=500&fit=crop',
    ],
    owner: user1Id,
  },

  // ── USER 2 PROPERTIES ──────────────────────────────────────────────
  {
    title: '3-Bedroom Apartment in Kumba',
    description: 'Well-maintained 3-bedroom apartment on a quiet street in Kumba. Master bedroom with en-suite, spacious living area, and a veranda overlooking the neighbourhood. Close to Kumba central market and main road.',
    price: 95000,
    city: 'Kumba',
    country: 'Cameroon',
    type: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
  {
    title: 'Large Compound House in Muyuka',
    description: 'Expansive 4-bedroom house with a large compound in Muyuka. The property includes fruit trees, a borehole, and separate quarters. Ideal for farming families or those seeking peace and quiet near the main road.',
    price: 200000,
    city: 'Muyuka',
    country: 'Cameroon',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
  {
    title: 'Self-Contained Studio in Mutengene',
    description: 'Neat and compact studio in Mutengene junction area. Running water, tiled bathroom, and electricity. Easy access to Tiko and Buea via transport. Great starter home for young professionals.',
    price: 35000,
    city: 'Mutengene',
    country: 'Cameroon',
    type: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
  {
    title: 'Modern Apartment in Ekona',
    description: '2-bedroom apartment in the calm and green Ekona neighbourhood. Tiled throughout, with a fitted kitchen and a balcony. Close to CDC Ekona plantation and Buea road. Quiet environment suitable for a small family.',
    price: 75000,
    city: 'Ekona',
    country: 'Cameroon',
    type: 'Apartment',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
  {
    title: 'Hilltop House in Buea Wokoko',
    description: 'Stunning 3-bedroom hilltop house in the Wokoko area of Buea with panoramic views of the Gulf of Guinea. The house features a rooftop terrace, solar panels, and a fully tiled compound. A premium property in a prestige neighbourhood.',
    price: 380000,
    city: 'Buea',
    country: 'Cameroon',
    type: 'House',
    images: [
      'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1601760562234-9814eea6db90?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
  {
    title: 'Seaside Studio in Idenau',
    description: 'Charming beachside studio in Idenau, perfect for a fishing community lifestyle or a weekend retreat. Steps from the Atlantic coast with a clear ocean view. Affordable and peaceful.',
    price: 28000,
    city: 'Idenau',
    country: 'Cameroon',
    type: 'Studio',
    images: [
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800&h=500&fit=crop',
      'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?w=800&h=500&fit=crop',
    ],
    owner: user2Id,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Property.deleteMany({});
    console.log('Database cleared');

    const createdUsers = await Promise.all(
      users.map(async (u) => {
        const hashed = await bcrypt.hash(u.password, 10);
        return User.create({ ...u, password: hashed });
      })
    );

    const [user1, user2] = createdUsers;
    console.log(`Created users: ${user1.username}, ${user2.username}`);

    const properties = getProperties(user1._id, user2._id);
    await Property.insertMany(properties);
    console.log(`Seeded ${properties.length} properties`);

    console.log('\nSeed complete:');
    console.log(`  User 1 — ${user1.email} / Nkeng21%`);
    console.log(`  User 2 — ${user2.email} / Werina.com`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
