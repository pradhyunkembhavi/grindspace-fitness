import MembershipPlan from '../models/MembershipPlan.js';

export const getPlans = async (_req, res, next) => {
  try {
    const plans = await MembershipPlan.find({ isActive: true })
      .sort({ durationMonths: 1 })
      .lean();

    res.status(200).json({
      success: true,
      plans,
    });
  } catch (error) {
    next(error);
  }
};
