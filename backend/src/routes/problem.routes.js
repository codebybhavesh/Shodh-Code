import { Router } from 'express';
import { body, query } from 'express-validator';
import { listProblems, createProblem, updateProblem, getProblemMetadata } from '../controllers/problem.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';

const router = Router();

router.get(
  '/',
  [
    query('tags').optional().isString(),
    query('difficulty').optional().isIn(['Easy', 'Medium', 'Hard']),
    query('platform').optional().isString(),
    query('q').optional().isString(),
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('page').optional().isInt({ min: 1 })
  ],
  validate,
  listProblems
);

router.post(
  '/',
  requireAuth,
  requireRole('admin'),
  [
    body('problemId').isString().notEmpty(),
    body('title').isString().notEmpty(),
    body('tags').optional().isArray(),
    body('difficulty').isIn(['Easy', 'Medium', 'Hard']),
    body('platform').isString().notEmpty()
  ],
  validate,
  createProblem
);

router.put(
  '/:id',
  requireAuth,
  [
    body('title').optional().isString(),
    body('tags').optional().isArray(),
    body('difficulty').optional().isIn(['Easy', 'Medium', 'Hard']),
    body('platform').optional().isString(),
    body('url').optional().isString()
  ],
  validate,
  updateProblem
);

export default router;

// Public metadata endpoint: fetch difficulty by URL
router.get(
  '/metadata',
  [
    query('url').isString().notEmpty()
  ],
  validate,
  getProblemMetadata
);





