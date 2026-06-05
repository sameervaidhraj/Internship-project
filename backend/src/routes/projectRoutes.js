import { Router } from 'express';
import { body } from 'express-validator';
import { createProject, deleteProject, listProjects, updateProject } from '../controllers/projectController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', listProjects);
router.post(
  '/',
  requireAuth,
  [body('title').notEmpty(), body('description').notEmpty()],
  createProject
);
router.put('/:id', requireAuth, updateProject);
router.delete('/:id', requireAuth, deleteProject);

export default router;
