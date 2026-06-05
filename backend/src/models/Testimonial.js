import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, trim: true },
    company: { type: String, trim: true },
    feedback: { type: String, required: true, trim: true },
    image: { type: String, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', testimonialSchema);
