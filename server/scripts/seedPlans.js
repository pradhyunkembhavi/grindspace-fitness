import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import MembershipPlan from '../models/MembershipPlan.js';

const PREDEFINED_PLANS = [
  {
    slug: 'MONTHLY',
    name: 'Monthly',
    durationMonths: 1,
    price: 2000,
    currency: 'INR',
    isActive: true,
  },
  {
    slug: 'QUARTERLY',
    name: 'Quarterly',
    durationMonths: 3,
    price: 5000,
    currency: 'INR',
    isActive: true,
  },
  {
    slug: 'HALF_YEARLY',
    name: 'Half Yearly',
    durationMonths: 6,
    price: 9000,
    currency: 'INR',
    isActive: true,
  },
  {
    slug: 'YEARLY',
    name: 'Yearly',
    durationMonths: 12,
    price: 12000,
    currency: 'INR',
    isActive: true,
  },
];

const seedPlans = async () => {
  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }

  try {
    for (const plan of PREDEFINED_PLANS) {
      await MembershipPlan.findOneAndUpdate(
        { slug: plan.slug },
        { $set: plan },
        { upsert: true, new: true, runValidators: true }
      );
    }
    console.log('Membership plans seeded successfully (4 plans).');
  } finally {
    await mongoose.disconnect();
  }
};

seedPlans().catch((error) => {
  console.error(`Seed plans failed: ${error.message}`);
  process.exit(1);
});
