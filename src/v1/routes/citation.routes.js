import { Router } from 'express';
import { all } from '../controllers/citations.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

/**
 * @openapi
 * /citations/all:
 *   get:
 *     summary: get all citations
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 */
router.get('/all', all);

export default router;
