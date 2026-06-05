import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import { connectDatabase } from '../config/db.js';
import User from '../models/User.js';
import Project from '../models/Project.js';
import Certification from '../models/Certification.js';
import Testimonial from '../models/Testimonial.js';
import { certificationsSeed, featuredProjects, testimonialsSeed, portfolioProfile } from '../data/portfolioSeed.js';

const seed = async () => {
  await connectDatabase(process.env.MONGODB_URI);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    await User.create({
      name: portfolioProfile.name,
      email: adminEmail,
      password: hashedPassword,
      role: 'admin'
    });
  }

  await Project.deleteMany({});
  await Certification.deleteMany({});
  await Testimonial.deleteMany({});
  await Project.insertMany(featuredProjects);
  await Certification.insertMany(certificationsSeed);
  await Testimonial.insertMany(testimonialsSeed);

  console.log('Database seeded successfully');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
