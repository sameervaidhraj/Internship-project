import Certification from '../models/Certification.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const listCertifications = asyncHandler(async (req, res) => {
  const certifications = await Certification.find().sort({ issueDate: -1 });
  res.json(certifications);
});

export const createCertification = asyncHandler(async (req, res) => {
  const certification = await Certification.create(req.body);
  res.status(201).json(certification);
});

export const updateCertification = asyncHandler(async (req, res) => {
  const certification = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!certification) return res.status(404).json({ message: 'Certification not found' });
  res.json(certification);
});

export const deleteCertification = asyncHandler(async (req, res) => {
  const certification = await Certification.findByIdAndDelete(req.params.id);
  if (!certification) return res.status(404).json({ message: 'Certification not found' });
  res.json({ message: 'Certification deleted' });
});
