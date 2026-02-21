import { Schema, Types, model } from 'mongoose';

const studentSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1 },
    group: { type: Types.ObjectId, ref: 'Group', required: true }
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false
  }
);

export default model('Student', studentSchema);
