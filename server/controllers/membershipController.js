import Membership from '../models/Membership.js';

export const getMyMemberships = async (req, res, next) => {
  try {
    const memberships = await Membership.find({ userId: req.user._id })
      .populate('planId', 'slug name durationMonths price currency')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      memberships,
    });
  } catch (error) {
    next(error);
  }
};
