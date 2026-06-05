import { validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { createTransporter } from '../config/email.js';

export const createContact = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Validation failed', errors: errors.array() });
  }

  const contact = await Contact.create(req.body);
  const transporter = createTransporter();

  if (transporter) {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: `Portfolio contact: ${contact.subject}`,
      text: `Name: ${contact.name}\nEmail: ${contact.email}\n\n${contact.message}`
    });
  }

  res.status(201).json({ message: 'Message sent successfully', contact });
});

export const listContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});
