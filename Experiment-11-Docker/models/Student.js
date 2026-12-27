import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 1 },
    branch: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Student', studentSchema);
