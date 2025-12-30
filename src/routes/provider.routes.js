// Provider routes

import express from "express";
import { createProvider } from "../controllers/provider.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.post("/", authenticateJWT, createProvider);

export default router;
