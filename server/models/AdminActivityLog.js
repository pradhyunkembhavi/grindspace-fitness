import mongoose from 'mongoose';

const adminActivityLogSchema = new mongoose.Schema({
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  action: {
    type: String,
    required: true,
    trim: true,
  },
  targetType: {
    type: String,
    enum: ['USER', 'PLAN', 'EXPORT', 'SYSTEM'],
    required: true,
  },
  targetId: {
    type: String,
    default: null,
  },
  summary: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

const AdminActivityLog = mongoose.model('AdminActivityLog', adminActivityLogSchema);
export default AdminActivityLog;
