import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { isDatabaseConnected } from './config/db.js';
import { verifyOrigin, getAllowedOrigins } from './middleware/csrfMiddleware.js';
import { requireDatabase } from './middleware/authMiddleware.js';
import { handleWebhook } from './controllers/paymentController.js';
import authRoutes from './routes/authRoutes.js';
import planRoutes from './routes/planRoutes.js';
import membershipRoutes from './routes/membershipRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import demoRoutes from './routes/demoRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';
import AppError from './utils/AppError.js';

const app = express();

// Required on Render / reverse-proxy hosts for accurate client IP rate limiting and secure cookies
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: (origin, callback) => {
      const allowed = getAllowedOrigins();
      if (!origin || allowed.includes(origin)) {
        return callback(null, true);
      }
      return callback(new AppError('Not allowed by CORS', 403));
    },
    credentials: true,
  })
);

// Razorpay webhook requires raw body for HMAC signature verification before express.json()
app.post(
  '/api/payments/webhook',
  express.raw({ type: 'application/json' }),
  requireDatabase,
  handleWebhook
);

app.use(express.json({ limit: '16kb' }));
app.use(cookieParser());
app.use(verifyOrigin);

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Grindspace Fitness API is running',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/demo', demoRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
