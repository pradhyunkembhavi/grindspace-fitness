import crypto from 'crypto';
import AppError from '../utils/AppError.js';

const timingSafeCompare = (a, b) => {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
};

export const verifyPaymentSignature = ({ orderId, paymentId, signature }) => {
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!secret) {
    throw new AppError('RAZORPAY_KEY_SECRET is not configured.', 503);
  }
  if (!orderId || !paymentId || !signature) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  return timingSafeCompare(expected, signature);
};

export const verifyWebhookSignature = (rawBodyBuffer, signature) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
  if (!webhookSecret) {
    throw new AppError('RAZORPAY_WEBHOOK_SECRET is not configured.', 503);
  }
  if (!rawBodyBuffer || !signature) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBodyBuffer)
    .digest('hex');
  return timingSafeCompare(expected, signature);
};
