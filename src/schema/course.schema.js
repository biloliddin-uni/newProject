import { Schema, model } from 'mongoose';

const courseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    duration: { type: Number, required: true, min: 1 }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export default model('Course', courseSchema);
