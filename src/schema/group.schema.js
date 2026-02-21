import { Schema, Types, model } from 'mongoose';

const groupSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    course: { type: Types.ObjectId, ref: 'Course', required: true },
    teacher: { type: Types.ObjectId, ref: 'Teacher', required: true },
    startDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export default model('Group', groupSchema);
