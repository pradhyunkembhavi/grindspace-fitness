import mongoose from 'mongoose';

const demoPaymentSchema = new mongoose.Schema(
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
    demoMembershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'DemoMembership',
      default: null,
    },
    demoOrderId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    demoTransactionId: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      required: true,
      default: 'INR',
    },
    paymentStatus: {
      type: String,
      enum: ['CAPTURED', 'FAILED', 'CANCELLED'],
      required: true,
    },
    isDemo: {
      type: Boolean,
      default: true,
      immutable: true,
    },
  },
  { timestamps: true }
);

const DemoPayment = mongoose.model('DemoPayment', demoPaymentSchema);
export default DemoPayment;
