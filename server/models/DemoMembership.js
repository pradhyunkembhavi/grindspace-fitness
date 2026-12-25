import mongoose from 'mongoose';

const demoMembershipSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'MembershipPlan',
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    expiryDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'SCHEDULED', 'EXPIRED'],
      default: 'ACTIVE',
      index: true,
    },
    demoPaymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DemoPayment',
      default: null,
    },
    isDemo: {
      type: Boolean,
      default: true,
      immutable: true,
    },
  },
  { timestamps: true }
);

const DemoMembership = mongoose.model('DemoMembership', demoMembershipSchema);
export default DemoMembership;
