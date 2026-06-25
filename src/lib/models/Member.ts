import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IMember extends Document {
  userId: Types.ObjectId;
  plan: 'monthly' | 'quarterly' | 'annual';
  startDate: Date;
  endDate: Date;
  status: 'active' | 'expired' | 'trial';
  createdAt: Date;
}

const MemberSchema = new Schema<IMember>({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
  },
  plan: {
    type: String,
    enum: ['monthly', 'quarterly', 'annual'],
    required: [true, 'Plan is required'],
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required'],
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'trial'],
    default: 'active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Member =
  mongoose.models.Member || mongoose.model<IMember>('Member', MemberSchema);

export default Member;
