import mongoose from 'mongoose';

const webhookEventSchema = new mongoose.Schema({
  eventId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  eventType: {
    type: String,
    required: true,
    trim: true,
  },
  processingStatus: {
    type: String,
    enum: ['RECEIVED', 'PROCESSED', 'FAILED'],
    default: 'RECEIVED',
  },
  receivedAt: {
    type: Date,
    default: Date.now,
  },
  processedAt: {
    type: Date,
    default: null,
  },
});

const WebhookEvent = mongoose.model('WebhookEvent', webhookEventSchema);
export default WebhookEvent;
