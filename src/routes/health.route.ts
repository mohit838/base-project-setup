import { Router } from "express";

import { AppConstant } from "../appConstant/app.constant.js";
import sendResponse from "../utils/sendResponse.js";

const router = Router();

/**
 * @openapi
 * /health:
 *   get:
 *     tags:
 *       - System
 *     summary: Health check
 *     description: Check if the API is running and healthy.
 *     responses:
 *       200:
 *         description: API is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Request completed successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     status:
 *                       type: string
 *                       example: healthy
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 */
router.get("/", (_req, res) => {
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: AppConstant.SUCCESS,
    data: {
      status: "healthy",
      timestamp: new Date().toISOString()
    }
  });
});

export default router;
