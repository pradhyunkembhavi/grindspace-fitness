import Payment from '../models/Payment.js';
import MembershipPlan from '../models/MembershipPlan.js';
import WebhookEvent from '../models/WebhookEvent.js';
import AppError from '../utils/AppError.js';
import { getRazorpayClient, getRazorpayKeyId } from '../config/razorpay.js';
import { activateMembershipForPayment } from '../services/membershipService.js';
import {
  verifyPaymentSignature,
  verifyWebhookSignature,
} from '../services/paymentService.js';

export const createOrder = async (req, res, next) => {
  try {
    const rawPlan = req.body?.planSlug || req.body?.planId;
    if (!rawPlan) {
      return next(new AppError('planSlug is required.', 400));
    }

    const normalizedSlug = String(rawPlan).trim().toUpperCase().replace(/-/g, '_');
    const plan = await MembershipPlan.findOne({
      slug: normalizedSlug,
      isActive: true,
    });

    if (!plan) {
      return next(new AppError('Selected membership plan was not found.', 404));
    }

    // Never trust client-supplied prices; always compute paise from MongoDB plan.
    const amountInPaise = Math.round(plan.price * 100);
    const razorpay = getRazorpayClient();

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `gs_${req.user._id.toString().slice(-6)}_${Date.now()}`,
      notes: {
        userId: req.user._id.toString(),
        planId: plan._id.toString(),
        planSlug: plan.slug,
      },
    });

    await Payment.create({
      userId: req.user._id,
      planId: plan._id,
      razorpayOrderId: order.id,
      amount: plan.price,
      currency: 'INR',
      paymentStatus: 'CREATED',
      verificationStatus: 'PENDING',
    });

    res.status(201).json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      keyId: getRazorpayKeyId(),
      plan: {
        id: plan._id,
        slug: plan.slug,
        name: plan.name,
        durationMonths: plan.durationMonths,
        price: plan.price,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return next(new AppError('Missing Razorpay payment verification parameters.', 400));
    }

    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
      userId: req.user._id,
    });

    if (!payment) {
      return next(new AppError('Payment order record not found.', 404));
    }

    // Idempotency guard
    if (payment.verificationStatus === 'VERIFIED' && payment.membershipId) {
      const existingMembership = await activateMembershipForPayment(payment);
      return res.status(200).json({
        success: true,
        message: 'Payment already verified.',
        payment,
        membership: existingMembership,
      });
    }

    const isValidSignature = verifyPaymentSignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!isValidSignature) {
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.paymentStatus = 'FAILED';
      payment.verificationStatus = 'FAILED';
      await payment.save();
      return next(new AppError('Invalid Razorpay payment signature.', 400));
    }

    const razorpay = getRazorpayClient();
    const rzpPayment = await razorpay.payments.fetch(razorpay_payment_id);

    const expectedPaise = Math.round(payment.amount * 100);
    if (
      rzpPayment.status !== 'captured' ||
      rzpPayment.order_id !== razorpay_order_id ||
      rzpPayment.amount !== expectedPaise
    ) {
      payment.razorpayPaymentId = razorpay_payment_id;
      payment.paymentStatus = 'FAILED';
      payment.verificationStatus = 'FAILED';
      await payment.save();
      return next(
        new AppError('Payment is not captured or does not match order amount.', 400)
      );
    }

    payment.razorpayPaymentId = razorpay_payment_id;
    payment.paymentStatus = 'CAPTURED';
    payment.verificationStatus = 'VERIFIED';
    await payment.save();

    const membership = await activateMembershipForPayment(payment);

    res.status(200).json({
      success: true,
      message: 'Payment verified and membership activated.',
      payment,
      membership,
    });
  } catch (error) {
    next(error);
  }
};

export const getPaymentStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const payment = await Payment.findOne({
      razorpayOrderId: orderId,
      userId: req.user._id,
    })
      .populate('planId', 'slug name durationMonths price currency')
      .populate('membershipId', 'status startDate expiryDate')
      .lean();

    if (!payment) {
      return next(new AppError('Payment record not found.', 404));
    }

    res.status(200).json({
      success: true,
      payment,
    });
  } catch (error) {
    next(error);
  }
};

export const handleWebhook = async (req, res, next) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const isValid = verifyWebhookSignature(req.body, signature);

    if (!isValid) {
      return next(new AppError('Invalid Razorpay webhook signature.', 400));
    }

    const payload = JSON.parse(req.body.toString('utf8'));
    const eventType = payload.event;
    const paymentEntity = payload.payload?.payment?.entity;
    const eventId =
      req.headers['x-razorpay-event-id'] ||
      `${eventType}:${paymentEntity?.id || payload.created_at}`;

    const existingEvent = await WebhookEvent.findOne({ eventId });
    if (existingEvent && existingEvent.processingStatus === 'PROCESSED') {
      return res.status(200).json({ received: true, duplicate: true });
    }

    const eventRecord =
      existingEvent ||
      (await WebhookEvent.create({
        eventId,
        eventType,
        processingStatus: 'RECEIVED',
      }));

    if (eventType === 'payment.captured' && paymentEntity?.order_id) {
      const payment = await Payment.findOne({
        razorpayOrderId: paymentEntity.order_id,
      });
      if (payment) {
        payment.razorpayPaymentId = paymentEntity.id;
        payment.paymentStatus = 'CAPTURED';
        payment.verificationStatus = 'VERIFIED';
        await payment.save();
        await activateMembershipForPayment(payment);
      }
    } else if (eventType === 'payment.failed' && paymentEntity?.order_id) {
      const payment = await Payment.findOne({
        razorpayOrderId: paymentEntity.order_id,
      });
      if (payment && payment.verificationStatus !== 'VERIFIED') {
        payment.razorpayPaymentId = paymentEntity.id;
        payment.paymentStatus = 'FAILED';
        payment.verificationStatus = 'FAILED';
        await payment.save();
      }
    }

    eventRecord.processingStatus = 'PROCESSED';
    eventRecord.processedAt = new Date();
    await eventRecord.save();

    res.status(200).json({ received: true });
  } catch (error) {
    next(error);
  }
};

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
