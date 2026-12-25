import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';

const SALT_ROUNDS = 12;

const seedAdmin = async () => {
  const adminName = process.env.ADMIN_NAME?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminName || !adminEmail || !adminPassword) {
    console.error('ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD must be set in server/.env.');
    process.exit(1);
  }

  if (adminPassword.length < 8) {
    console.error('ADMIN_PASSWORD must be at least 8 characters long.');
    process.exit(1);
  }

  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }

  try {
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      if (existingAdmin.role !== 'ADMIN') {
        console.error('A non-admin user already exists with ADMIN_EMAIL.');
        process.exit(1);
      }
      console.log(`Administrator account already exists for ${adminEmail}.`);
      return;
    }

    const passwordHash = await bcrypt.hash(adminPassword, SALT_ROUNDS);

    await User.create({
      fullName: adminName,
      email: adminEmail,
      phone: '0000000000',
      passwordHash,
      role: 'ADMIN',
      accountStatus: 'ACTIVE',
    });

    console.log(`Administrator account initialized for ${adminEmail}.`);
  } finally {
    await mongoose.disconnect();
  }
};

seedAdmin().catch((error) => {
  console.error(`Admin seed failed: ${error.message}`);
  process.exit(1);
});
