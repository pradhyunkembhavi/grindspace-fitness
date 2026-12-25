import User from '../models/User.js';
import Membership from '../models/Membership.js';
import MembershipPlan from '../models/MembershipPlan.js';
import Payment from '../models/Payment.js';
import AppError from '../utils/AppError.js';

const parsePagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  return { page, limit, skip: (page - 1) * limit };
};

export const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      totalUsers,
      activeMemberships,
      scheduledMemberships,
      expiredMemberships,
      successfulPaymentsAgg,
      plans,
      recentTransactions,
    ] = await Promise.all([
      User.countDocuments({ role: 'USER' }),
      Membership.countDocuments({ status: 'ACTIVE' }),
      Membership.countDocuments({ status: 'SCHEDULED' }),
      Membership.countDocuments({ status: 'EXPIRED' }),
      Payment.aggregate([
        { $match: { verificationStatus: 'VERIFIED', paymentStatus: 'CAPTURED' } },
        {
          $group: {
            _id: null,
            count: { $sum: 1 },
            totalAmount: { $sum: '$amount' },
          },
        },
      ]),
      MembershipPlan.find({ isActive: true }).sort({ durationMonths: 1 }).lean(),
      Payment.find()
        .populate('userId', 'fullName email')
        .populate({
          path: 'membershipId',
          select: 'planId',
          populate: { path: 'planId', select: 'name durationMonths price' },
        })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    const paymentStats = successfulPaymentsAgg[0] || { count: 0, totalAmount: 0 };

    const activeByPlanAgg = await Membership.aggregate([
      { $match: { status: 'ACTIVE' } },
      { $group: { _id: '$planId', count: { $sum: 1 } } },
    ]);
    const activeByPlanMap = new Map(
      activeByPlanAgg.map((item) => [String(item._id), item.count])
    );

    const planDistribution = plans.map((plan) => {
      const count = activeByPlanMap.get(String(plan._id)) || 0;
      const percent =
        activeMemberships > 0 ? Math.round((count / activeMemberships) * 100) : 0;
      return {
        planId: plan._id,
        name: plan.name,
        price: plan.price,
        count,
        percent,
      };
    });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        activeMemberships,
        scheduledMemberships,
        expiredMemberships,
        totalSuccessfulPayments: paymentStats.count,
        totalVerifiedRevenue: paymentStats.totalAmount,
      },
      planDistribution,
      recentTransactions,
    });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const search = req.query.search?.trim();
    const accountStatus = req.query.accountStatus?.trim().toUpperCase();

    const filter = { role: 'USER' };
    if (accountStatus && ['ACTIVE', 'SUSPENDED'].includes(accountStatus)) {
      filter.accountStatus = accountStatus;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ fullName: regex }, { email: regex }, { phone: regex }];
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .select('fullName email phone role accountStatus createdAt')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    const userIds = users.map((u) => u._id);
    const memberships = await Membership.find({ userId: { $in: userIds } })
      .populate('planId', 'name durationMonths')
      .sort({ createdAt: -1 })
      .lean();

    const latestMembershipByUser = new Map();
    for (const m of memberships) {
      const key = String(m.userId);
      if (!latestMembershipByUser.has(key)) {
        latestMembershipByUser.set(key, m);
      }
    }

    const enrichedUsers = users.map((u) => {
      const latest = latestMembershipByUser.get(String(u._id));
      return {
        ...u,
        membershipStatus: latest?.status || 'NONE',
        currentPlan: latest?.planId
          ? `${latest.planId.name} (${latest.planId.durationMonths} Months)`
          : 'No Membership',
      };
    });

    res.status(200).json({
      success: true,
      users: enrichedUsers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMemberships = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const status = req.query.status?.trim().toUpperCase();
    const search = req.query.search?.trim().toLowerCase();

    const filter = {};
    if (
      status &&
      ['PENDING', 'ACTIVE', 'SCHEDULED', 'EXPIRED', 'CANCELLED'].includes(status)
    ) {
      filter.status = status;
    }

    const allMemberships = await Membership.find(filter)
      .populate('userId', 'fullName email')
      .populate('planId', 'name durationMonths price')
      .sort({ createdAt: -1 })
      .lean();

    const filtered = search
      ? allMemberships.filter(
          (m) =>
            m.userId?.fullName?.toLowerCase().includes(search) ||
            m.userId?.email?.toLowerCase().includes(search) ||
            m.planId?.name?.toLowerCase().includes(search)
        )
      : allMemberships;

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      memberships: paginated,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPayments = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const status = req.query.status?.trim().toUpperCase();
    const search = req.query.search?.trim().toLowerCase();

    const filter = {};
    if (status && ['CREATED', 'CAPTURED', 'FAILED'].includes(status)) {
      filter.paymentStatus = status;
    }

    const allPayments = await Payment.find(filter)
      .populate('userId', 'fullName email')
      .populate({
        path: 'membershipId',
        select: 'planId',
        populate: { path: 'planId', select: 'name durationMonths' },
      })
      .sort({ createdAt: -1 })
      .lean();

    const filtered = search
      ? allPayments.filter(
          (p) =>
            p.razorpayOrderId?.toLowerCase().includes(search) ||
            p.razorpayPaymentId?.toLowerCase().includes(search) ||
            p.userId?.fullName?.toLowerCase().includes(search) ||
            p.userId?.email?.toLowerCase().includes(search)
        )
      : allPayments;

    const total = filtered.length;
    const paginated = filtered.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      payments: paginated,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const nextStatus = req.body.accountStatus?.trim().toUpperCase();

    if (!['ACTIVE', 'SUSPENDED'].includes(nextStatus)) {
      return next(new AppError('accountStatus must be ACTIVE or SUSPENDED.', 400));
    }

    if (String(req.user._id) === String(id)) {
      return next(new AppError('Administrators cannot suspend their own account.', 400));
    }

    const user = await User.findById(id);
    if (!user) {
      return next(new AppError('User not found.', 404));
    }

    if (user.role === 'ADMIN') {
      return next(new AppError('Cannot change status of another administrator.', 403));
    }

    user.accountStatus = nextStatus;
    if (nextStatus === 'SUSPENDED') {
      user.tokenVersion += 1;
    }
    await user.save();

    res.status(200).json({
      success: true,
      message: `User account ${nextStatus.toLowerCase()} successfully.`,
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};
