import { Router } from 'express';
import { body } from 'express-validator';
import {
  createTestimonial,
  deleteTestimonial,
  listTestimonials,
  updateTestimonial
} from '../controllers/testimonialController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', listTestimonials);
router.post('/', requireAuth, [body('name').notEmpty(), body('feedback').notEmpty()], createTestimonial);
router.put('/:id', requireAuth, updateTestimonial);
router.delete('/:id', requireAuth, deleteTestimonial);

export default router;
