import Payment from '../models/Payment.js';

export const getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ userId: req.user._id })
      .populate('planId', 'name durationMonths price')
      .populate({
        path: 'membershipId',
        select: 'planId status startDate expiryDate',
        populate: {
          path: 'planId',
          select: 'name durationMonths price',
        },
      })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      payments,
    });
  } catch (error) {
    next(error);
  }
};
