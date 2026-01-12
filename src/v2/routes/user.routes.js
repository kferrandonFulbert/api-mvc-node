/**
 * @openapi
 * /users/profile:
 *   get:
 *     summary: Get current user profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 role:
 *                   type: string
 *       401:
 *         description: Unauthorized
 */
import { Router } from 'express';
import { profile, info } from '../controllers/user.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/profile', authMiddleware, profile);

/**
 * @openapi
 * /users/info:
 *   get:
 *     summary: Simple info endpoint with API version and OS info
 *     responses:
 *       200:
 *         description: OK with version and OS information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                 api_version:
 *                   type: string
 *                 os:
 *                   type: string
 *                 arch:
 *                   type: string
 *                 hostname:
 *                   type: string
 */
router.get('/info', info);

export default router;
