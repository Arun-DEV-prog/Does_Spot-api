// Refill routes
import express from "express";

const router = express.Router();

import { approveRefill, denyRefill } from "../controllers/refill.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

router.post("/:refillId/approve", authenticateJWT, approveRefill);
router.post("/:refillId/deny", authenticateJWT, denyRefill);

export default router;
