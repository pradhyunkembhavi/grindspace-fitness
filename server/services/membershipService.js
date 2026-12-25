import Membership from '../models/Membership.js';
import MembershipPlan from '../models/MembershipPlan.js';
import AppError from '../utils/AppError.js';

/**
 * Adds calendar months while clamping end-of-month dates (e.g., Jan 31 + 1m -> Feb 28/29).
 */
export const addCalendarMonths = (startDate, months) => {
  const result = new Date(startDate);
  const targetDay = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + months);
  const daysInTargetMonth = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();
  result.setDate(Math.min(targetDay, daysInTargetMonth));
  return result;
};

/**
 * Idempotently activates or schedules a membership for a verified payment.
 * Prevents duplicate activation if called multiple times for the same payment.
 */
export const activateMembershipForPayment = async (payment) => {
  if (payment.membershipId) {
    const existingMembership = await Membership.findById(payment.membershipId)
      .populate('planId', 'slug name durationMonths price currency');
    if (existingMembership) {
      return existingMembership;
    }
  }

  const existingByPayment = await Membership.findOne({ paymentId: payment._id })
    .populate('planId', 'slug name durationMonths price currency');
  if (existingByPayment) {
    payment.membershipId = existingByPayment._id;
    await payment.save();
    return existingByPayment;
  }

  const plan = await MembershipPlan.findById(payment.planId);
  if (!plan) {
    throw new AppError('Associated membership plan not found.', 404);
  }

  const now = new Date();
  const latestActiveOrScheduled = await Membership.findOne({
    userId: payment.userId,
    status: { $in: ['ACTIVE', 'SCHEDULED'] },
    expiryDate: { $gt: now },
  }).sort({ expiryDate: -1 });

  const startDate = latestActiveOrScheduled
    ? new Date(latestActiveOrScheduled.expiryDate)
    : now;
  const expiryDate = addCalendarMonths(startDate, plan.durationMonths);
  const status = latestActiveOrScheduled ? 'SCHEDULED' : 'ACTIVE';

  const membership = await Membership.create({
    userId: payment.userId,
    planId: plan._id,
    startDate,
    expiryDate,
    status,
    paymentId: payment._id,
  });

  payment.membershipId = membership._id;
  await payment.save();

  return membership.populate('planId', 'slug name durationMonths price currency');
};
