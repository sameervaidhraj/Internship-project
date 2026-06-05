import { Router } from 'express';
import { body } from 'express-validator';
import { createContact, listContacts } from '../controllers/contactController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post(
  '/',
  [
    body('name').isLength({ min: 2 }),
    body('email').isEmail(),
    body('subject').isLength({ min: 2 }),
    body('message').isLength({ min: 10 })
  ],
  createContact
);
router.get('/', requireAuth, listContacts);

export default router;
