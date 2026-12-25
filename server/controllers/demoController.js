import crypto from 'crypto';
import MembershipPlan from '../models/MembershipPlan.js';
import DemoPayment from '../models/DemoPayment.js';
import DemoMembership from '../models/DemoMembership.js';
import AppError from '../utils/AppError.js';
import { addCalendarMonths } from '../services/membershipService.js';

const VALID_OUTCOMES = new Set(['SUCCESS', 'FAILED', 'CANCELLED']);

export const simulateDemoPayment = async (req, res, next) => {
  try {
    const rawPlan = req.body?.planSlug || req.body?.planId;
    const outcome = String(req.body?.outcome || '').trim().toUpperCase();

    if (!rawPlan) {
      return next(new AppError('planSlug is required.', 400));
    }
    if (!VALID_OUTCOMES.has(outcome)) {
      return next(
        new AppError('outcome must be SUCCESS, FAILED, or CANCELLED.', 400)
      );
    }

    const normalizedSlug = String(rawPlan).trim().toUpperCase().replace(/-/g, '_');
    const plan = await MembershipPlan.findOne({
      slug: normalizedSlug,
      isActive: true,
    });

    if (!plan) {
      return next(new AppError('Selected membership plan was not found.', 404));
    }

    const rand = crypto.randomBytes(4).toString('hex');
    const demoOrderId = `demo_order_${Date.now()}_${rand}`;
    const paymentStatus = outcome === 'SUCCESS' ? 'CAPTURED' : outcome;

    const demoPayment = await DemoPayment.create({
      userId: req.user._id,
      planId: plan._id,
      demoOrderId,
      demoTransactionId:
        outcome === 'SUCCESS' ? `demo_pay_${Date.now()}_${rand}` : undefined,
      amount: plan.price,
      currency: 'INR',
      paymentStatus,
    });

    let demoMembership = null;
    if (outcome === 'SUCCESS') {
      const now = new Date();
      const latestDemo = await DemoMembership.findOne({
        userId: req.user._id,
        status: { $in: ['ACTIVE', 'SCHEDULED'] },
        expiryDate: { $gt: now },
      }).sort({ expiryDate: -1 });

      const startDate = latestDemo ? new Date(latestDemo.expiryDate) : now;
      const expiryDate = addCalendarMonths(startDate, plan.durationMonths);
      const status = latestDemo ? 'SCHEDULED' : 'ACTIVE';

      demoMembership = await DemoMembership.create({
        userId: req.user._id,
        planId: plan._id,
        startDate,
        expiryDate,
        status,
        demoPaymentId: demoPayment._id,
      });

      demoPayment.demoMembershipId = demoMembership._id;
      await demoPayment.save();
      await demoMembership.populate('planId', 'slug name durationMonths price currency');
    }

    await demoPayment.populate('planId', 'slug name durationMonths price currency');

    res.status(201).json({
      success: true,
      isDemo: true,
      message:
        outcome === 'SUCCESS'
          ? 'Demo payment simulated. Demo membership activated (no real money transferred).'
          : `Demo payment marked as ${outcome}.`,
      demoPayment,
      demoMembership,
    });
  } catch (error) {
    next(error);
  }
};

export const getDemoPaymentStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const demoPayment = await DemoPayment.findOne({
      demoOrderId: orderId,
      userId: req.user._id,
    })
      .populate('planId', 'slug name durationMonths price currency')
      .populate('demoMembershipId', 'status startDate expiryDate isDemo')
      .lean();

    if (!demoPayment) {
      return next(new AppError('Demo payment record not found.', 404));
    }

    res.status(200).json({
      success: true,
      demoPayment,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyDemoMemberships = async (req, res, next) => {
  try {
    const demoMemberships = await DemoMembership.find({ userId: req.user._id })
      .populate('planId', 'slug name durationMonths price currency')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      demoMemberships,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyDemoPayments = async (req, res, next) => {
  try {
    const demoPayments = await DemoPayment.find({ userId: req.user._id })
      .populate('planId', 'slug name durationMonths price')
      .populate({
        path: 'demoMembershipId',
        select: 'planId status startDate expiryDate',
        populate: { path: 'planId', select: 'name durationMonths price' },
      })
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      demoPayments,
    });
  } catch (error) {
    next(error);
  }
};
