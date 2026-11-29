import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { Product } from '../models/Product.js';
import { Collection } from '../models/Collection.js';
import { User } from '../models/User.js';
import { SEED_PRODUCTS, SEED_COLLECTIONS, SEED_DEMO_USER } from '../data/seedData.js';

dotenv.config();

const seedDatabase = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.trim() === '') {
    console.error('\x1b[31m%s\x1b[0m', '[SEED ERROR] MONGODB_URI is not configured in backend/.env.');
    console.log('Please save your connection string in backend/.env before running seed.');
    process.exit(1);
  }

  try {
    console.log('\x1b[36m%s\x1b[0m', 'Connecting to MongoDB Atlas...');
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000
    });
    console.log('\x1b[32m%s\x1b[0m', `✓ Connected to MongoDB Atlas Cluster: ${conn.connection.host}`);

    // Safe Idempotent Upsert for Products (Non-destructive)
    console.log(`Synchronizing ${SEED_PRODUCTS.length} AUREVIA vessels...`);
    for (const prod of SEED_PRODUCTS) {
      await Product.findOneAndUpdate(
        { id: prod.id },
        { $set: prod },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log('\x1b[32m%s\x1b[0m', `✓ ${SEED_PRODUCTS.length} vessels verified and synchronized`);

    // Safe Idempotent Upsert for Collections
    console.log(`Synchronizing ${SEED_COLLECTIONS.length} exclusive collections...`);
    for (const col of SEED_COLLECTIONS) {
      await Collection.findOneAndUpdate(
        { id: col.id },
        { $set: col },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log('\x1b[32m%s\x1b[0m', `✓ ${SEED_COLLECTIONS.length} collections verified and synchronized`);

    // Safe Upsert for Demo Client
    console.log('Synchronizing demo client credentials (Aarav Mehta)...');
    const existingUser = await User.findOne({ email: SEED_DEMO_USER.email.toLowerCase() });
    if (!existingUser) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(SEED_DEMO_USER.password, salt);

      await User.create({
        ...SEED_DEMO_USER,
        password: hashedPassword
      });
      console.log('\x1b[32m%s\x1b[0m', `✓ Demo client profile created: ${SEED_DEMO_USER.email}`);
    } else {
      console.log('\x1b[32m%s\x1b[0m', `✓ Demo client profile already present: ${SEED_DEMO_USER.email}`);
    }

    console.log('\x1b[32m%s\x1b[0m', '═══════════════════════════════════════════════════════════════════');
    console.log('\x1b[32m%s\x1b[0m', ' ★ [AUREVIA DATABASE SEED COMPLETE - ALL DATA SYNCHRONIZED]');
    console.log('\x1b[32m%s\x1b[0m', ` ★ Vessels: ${SEED_PRODUCTS.length} catalog masterworks`);
    console.log('\x1b[32m%s\x1b[0m', ` ★ Collections: ${SEED_COLLECTIONS.length} luxury lines`);
    console.log('\x1b[32m%s\x1b[0m', ` ★ Demo Patron: ${SEED_DEMO_USER.email}`);
    console.log('\x1b[32m%s\x1b[0m', '═══════════════════════════════════════════════════════════════════');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    // Redact any potential credentials from error output
    const cleanError = error.message.replace(/\/\/.*@/, '//<redacted>@');
    console.error('\x1b[31m%s\x1b[0m', `✗ [SEED ERROR] Failed to connect or seed database: ${cleanError}`);
    process.exit(1);
  }
};

seedDatabase();
