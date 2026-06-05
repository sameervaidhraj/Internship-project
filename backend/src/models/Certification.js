import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    issueDate: { type: String, required: true, trim: true },
    certificateImage: { type: String, trim: true },
    credentialURL: { type: String, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Certification', certificationSchema);
