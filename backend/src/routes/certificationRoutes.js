import { Router } from 'express';
import { body } from 'express-validator';
import {
  createCertification,
  deleteCertification,
  listCertifications,
  updateCertification
} from '../controllers/certificationController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', listCertifications);
router.post('/', requireAuth, [body('title').notEmpty(), body('issuer').notEmpty()], createCertification);
router.put('/:id', requireAuth, updateCertification);
router.delete('/:id', requireAuth, deleteCertification);

export default router;
