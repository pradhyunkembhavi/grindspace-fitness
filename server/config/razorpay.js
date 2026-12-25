import Razorpay from 'razorpay';
import AppError from '../utils/AppError.js';

export const isRazorpayConfigured = () => {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  const isPlaceholder = (v) => /^(YOUR_|REPLACE_|CHANGE_ME)/i.test(v || '');
  return Boolean(keyId && keySecret && !isPlaceholder(keyId) && !isPlaceholder(keySecret));
};

export const getRazorpayKeyId = () => {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  if (!keyId) {
    throw new AppError(
      'Razorpay credentials are not configured in server/.env.',
      503
    );
  }
  return keyId;
};

export const getRazorpayClient = () => {
  if (!isRazorpayConfigured()) {
    throw new AppError(
      'Razorpay credentials (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are not configured in server/.env.',
      503
    );
  }

  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID.trim(),
    key_secret: process.env.RAZORPAY_KEY_SECRET.trim(),
  });
};
