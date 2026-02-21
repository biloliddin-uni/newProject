import { Schema, Types, model } from 'mongoose';

const paymentSchema = new Schema(
  {
    student: { type: Types.ObjectId, ref: 'Student', required: true },
    amount: { type: Number, required: true, min: 0 },
    date: { type: Date, default: Date.now }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export default model('Payment', paymentSchema);
