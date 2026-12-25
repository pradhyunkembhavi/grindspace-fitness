import User from '../models/User.js';
import Membership from '../models/Membership.js';
import MembershipPlan from '../models/MembershipPlan.js';
import Payment from '../models/Payment.js';
import DemoPayment from '../models/DemoPayment.js';
import DemoMembership from '../models/DemoMembership.js';
import AdminActivityLog from '../models/AdminActivityLog.js';
import AppError from '../utils/AppError.js';

const parsePagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 10));
  return { page, limit, skip: (page - 1) * limit };
};

const getLastNMonthsBuckets = (count = 6) => {
  const buckets = [];
  const now = new Date();
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    buckets.push({ key, label });
  }
  return buckets;
};

const escapeCsvCell = (value) => {
  let str = value === null || value === undefined ? '' : String(value);
  // Prevent CSV formula injection in spreadsheet apps
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

const logAdminAction = async ({ adminId, action, targetType, targetId = null, summary }) => {
  try {
    await AdminActivityLog.create({
      adminId,
      action,
      targetType,
      targetId: targetId ? String(targetId) : null,
      summary,
    });
  } catch {
    // Non-blocking audit log write
  }
};

export const getDashboardStats = async (_req, res, next) => {
  try {
    const now = new Date();
    const in14Days = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    const [
      totalUsers,
      activeMemberships,
      scheduledMemberships,
      expiredMemberships,
      upcomingExpirations,
      successfulPaymentsAgg,
      paymentStatusAgg,
      monthlyRevenueAgg,
      monthlyUsersAgg,
      plans,
      recentTransactions,
      upcomingRenewalsList,
      demoPaymentsAgg,
      activeDemoMemberships,
    ] = await Promise.all([
      User.countDocuments({ role: 'USER' }),
      Membership.countDocuments({ status: 'ACTIVE' }),
      Membership.countDocuments({ status: 'SCHEDULED' }),
      Membership.countDocuments({ status: 'EXPIRED' }),
      Membership.countDocuments({
        status: 'ACTIVE',
        expiryDate: { $gte: now, $lte: in14Days },
      }),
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
      Payment.aggregate([
        { $group: { _id: '$paymentStatus', count: { $sum: 1 } } },
      ]),
      Payment.aggregate([
        {
          $match: {
            verificationStatus: 'VERIFIED',
            paymentStatus: 'CAPTURED',
            createdAt: { $gte: sixMonthsAgo },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            revenue: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
      ]),
      User.aggregate([
        {
          $match: {
            role: 'USER',
            createdAt: { $gte: sixMonthsAgo },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: '$createdAt' },
              month: { $month: '$createdAt' },
            },
            count: { $sum: 1 },
          },
        },
      ]),
      MembershipPlan.find().sort({ durationMonths: 1 }).lean(),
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
      Membership.find({
        status: 'ACTIVE',
        expiryDate: { $gte: now, $lte: in14Days },
      })
        .populate('userId', 'fullName email phone')
        .populate('planId', 'name durationMonths price')
        .sort({ expiryDate: 1 })
        .limit(5)
        .lean(),
      DemoPayment.aggregate([
        {
          $group: {
            _id: '$paymentStatus',
            count: { $sum: 1 },
            amount: { $sum: '$amount' },
          },
        },
      ]),
      DemoMembership.countDocuments({ status: 'ACTIVE' }),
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

    const buckets = getLastNMonthsBuckets(6);
    const revMap = new Map(
      monthlyRevenueAgg.map((r) => [
        `${r._id.year}-${String(r._id.month).padStart(2, '0')}`,
        { revenue: r.revenue, count: r.count },
      ])
    );
    const regMap = new Map(
      monthlyUsersAgg.map((u) => [
        `${u._id.year}-${String(u._id.month).padStart(2, '0')}`,
        u.count,
      ])
    );

    const monthlyRevenue = buckets.map((b) => ({
      month: b.label,
      revenue: revMap.get(b.key)?.revenue || 0,
      count: revMap.get(b.key)?.count || 0,
    }));

    const monthlyRegistrations = buckets.map((b) => ({
      month: b.label,
      count: regMap.get(b.key) || 0,
    }));

    const statusCountMap = new Map(
      paymentStatusAgg.map((s) => [s._id, s.count])
    );
    const paymentStatusBreakdown = ['CAPTURED', 'FAILED', 'CREATED'].map((status) => ({
      status,
      count: statusCountMap.get(status) || 0,
    }));

    const demoMap = new Map(demoPaymentsAgg.map((d) => [d._id, d]));
    const capturedDemo = demoMap.get('CAPTURED') || { count: 0, amount: 0 };
    const failedDemo = demoMap.get('FAILED') || { count: 0, amount: 0 };
    const cancelledDemo = demoMap.get('CANCELLED') || { count: 0, amount: 0 };

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        activeMemberships,
        scheduledMemberships,
        expiredMemberships,
        upcomingExpirations,
        totalSuccessfulPayments: paymentStats.count,
        totalVerifiedRevenue: paymentStats.totalAmount,
      },
      demoStats: {
        totalDemoPayments:
          capturedDemo.count + failedDemo.count + cancelledDemo.count,
        capturedDemoPayments: capturedDemo.count,
        failedDemoPayments: failedDemo.count,
        cancelledDemoPayments: cancelledDemo.count,
        activeDemoMemberships,
        simulatedRevenue: capturedDemo.amount,
      },
      charts: {
        monthlyRevenue,
        monthlyRegistrations,
        planDistribution,
        paymentStatusBreakdown,
      },
      planDistribution,
      recentTransactions,
      upcomingRenewalsList,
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
    const membershipStatus = req.query.membershipStatus?.trim().toUpperCase();

    const filter = { role: 'USER' };
    if (accountStatus && ['ACTIVE', 'SUSPENDED'].includes(accountStatus)) {
      filter.accountStatus = accountStatus;
    }
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ fullName: regex }, { email: regex }, { phone: regex }];
    }

    const users = await User.find(filter)
      .select('fullName email phone role accountStatus isDemoTester createdAt')
      .sort({ createdAt: -1 })
      .lean();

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

    let enrichedUsers = users.map((u) => {
      const latest = latestMembershipByUser.get(String(u._id));
      return {
        ...u,
        membershipStatus: latest?.status || 'NONE',
        currentPlan: latest?.planId
          ? `${latest.planId.name} (${latest.planId.durationMonths} Months)`
          : 'No Membership',
      };
    });

    if (
      membershipStatus &&
      ['ACTIVE', 'SCHEDULED', 'EXPIRED', 'PENDING', 'NONE'].includes(membershipStatus)
    ) {
      enrichedUsers = enrichedUsers.filter(
        (u) => u.membershipStatus === membershipStatus
      );
    }

    const total = enrichedUsers.length;
    const paginated = enrichedUsers.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      users: paginated,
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
    const expiringSoon = req.query.expiringSoon === 'true';

    const filter = {};
    if (
      status &&
      ['PENDING', 'ACTIVE', 'SCHEDULED', 'EXPIRED', 'CANCELLED'].includes(status)
    ) {
      filter.status = status;
    }

    if (expiringSoon) {
      const now = new Date();
      const in14Days = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
      filter.status = 'ACTIVE';
      filter.expiryDate = { $gte: now, $lte: in14Days };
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
    const startDate = req.query.startDate ? new Date(req.query.startDate) : null;
    const endDate = req.query.endDate ? new Date(req.query.endDate) : null;

    const filter = {};
    if (status && ['CREATED', 'CAPTURED', 'FAILED'].includes(status)) {
      filter.paymentStatus = status;
    }

    if ((startDate && !Number.isNaN(startDate.getTime())) || (endDate && !Number.isNaN(endDate.getTime()))) {
      filter.createdAt = {};
      if (startDate && !Number.isNaN(startDate.getTime())) {
        filter.createdAt.$gte = startDate;
      }
      if (endDate && !Number.isNaN(endDate.getTime())) {
        const endOfDay = new Date(endDate);
        endOfDay.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = endOfDay;
      }
    }

    const allPayments = await Payment.find(filter)
      .populate('userId', 'fullName email')
      .populate('planId', 'name durationMonths')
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

    await logAdminAction({
      adminId: req.user._id,
      action: 'USER_STATUS_UPDATED',
      targetType: 'USER',
      targetId: user._id,
      summary: `Set ${user.email} accountStatus to ${nextStatus}`,
    });

    res.status(200).json({
      success: true,
      message: `User account ${nextStatus.toLowerCase()} successfully.`,
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminPlans = async (_req, res, next) => {
  try {
    const plans = await MembershipPlan.find().sort({ durationMonths: 1 }).lean();
    res.status(200).json({
      success: true,
      plans,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAdminPlan = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { price, isActive } = req.body;

    const plan = await MembershipPlan.findById(id);
    if (!plan) {
      return next(new AppError('Membership plan not found.', 404));
    }

    const changes = [];
    if (price !== undefined) {
      const parsedPrice = Number(price);
      if (!Number.isInteger(parsedPrice) || parsedPrice <= 0) {
        return next(new AppError('Price must be a positive whole number in INR.', 400));
      }
      if (parsedPrice !== plan.price) {
        changes.push(`price ₹${plan.price} -> ₹${parsedPrice}`);
        plan.price = parsedPrice;
      }
    }

    if (isActive !== undefined) {
      if (typeof isActive !== 'boolean') {
        return next(new AppError('isActive must be a boolean.', 400));
      }
      if (isActive !== plan.isActive) {
        changes.push(`isActive ${plan.isActive} -> ${isActive}`);
        plan.isActive = isActive;
      }
    }

    await plan.save();

    if (changes.length > 0) {
      await logAdminAction({
        adminId: req.user._id,
        action: 'PLAN_UPDATED',
        targetType: 'PLAN',
        targetId: plan._id,
        summary: `Updated ${plan.name}: ${changes.join(', ')}`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Membership plan updated successfully.',
      plan,
    });
  } catch (error) {
    next(error);
  }
};

export const exportAdminCsv = async (req, res, next) => {
  try {
    const type = String(req.params.type || '').trim().toLowerCase();
    let headers = [];
    let rows = [];

    if (type === 'users') {
      const users = await User.find({ role: 'USER' })
        .select('fullName email phone accountStatus createdAt')
        .sort({ createdAt: -1 })
        .lean();
      headers = ['Full Name', 'Email', 'Phone', 'Account Status', 'Registered At'];
      rows = users.map((u) => [
        u.fullName,
        u.email,
        u.phone,
        u.accountStatus,
        u.createdAt?.toISOString() || '',
      ]);
    } else if (type === 'memberships') {
      const memberships = await Membership.find()
        .populate('userId', 'fullName email')
        .populate('planId', 'name durationMonths price')
        .sort({ createdAt: -1 })
        .lean();
      headers = ['Customer', 'Email', 'Plan', 'Duration (Months)', 'Price (INR)', 'Start Date', 'Expiry Date', 'Status'];
      rows = memberships.map((m) => [
        m.userId?.fullName || '',
        m.userId?.email || '',
        m.planId?.name || '',
        m.planId?.durationMonths || '',
        m.planId?.price || '',
        m.startDate?.toISOString() || '',
        m.expiryDate?.toISOString() || '',
        m.status,
      ]);
    } else if (type === 'payments') {
      const payments = await Payment.find()
        .populate('userId', 'fullName email')
        .populate('planId', 'name')
        .sort({ createdAt: -1 })
        .lean();
      headers = ['Order ID', 'Payment ID', 'Customer', 'Email', 'Plan', 'Amount (INR)', 'Currency', 'Payment Status', 'Verification Status', 'Created At'];
      rows = payments.map((p) => [
        p.razorpayOrderId,
        p.razorpayPaymentId || '',
        p.userId?.fullName || '',
        p.userId?.email || '',
        p.planId?.name || '',
        p.amount,
        p.currency,
        p.paymentStatus,
        p.verificationStatus,
        p.createdAt?.toISOString() || '',
      ]);
    } else {
      return next(new AppError('Invalid export type. Use users, memberships, or payments.', 400));
    }

    const csvLines = [
      headers.map(escapeCsvCell).join(','),
      ...rows.map((r) => r.map(escapeCsvCell).join(',')),
    ];

    await logAdminAction({
      adminId: req.user._id,
      action: 'CSV_EXPORTED',
      targetType: 'EXPORT',
      targetId: type,
      summary: `Exported ${type} CSV (${rows.length} rows)`,
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="grindspace-${type}.csv"`
    );
    res.status(200).send(csvLines.join('\r\n'));
  } catch (error) {
    next(error);
  }
};

export const getAdminActivityLogs = async (req, res, next) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const [logs, total] = await Promise.all([
      AdminActivityLog.find()
        .populate('adminId', 'fullName email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      AdminActivityLog.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      logs,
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
