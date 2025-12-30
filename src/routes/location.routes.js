// Location routes

import express from "express";
import { createLocation } from "../controllers/location.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.post("/", authenticateJWT, createLocation);

export default router;
