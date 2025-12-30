// Medication routes

import express from "express";
import { searchMedication } from "../controllers/medication.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.get("/search", authenticateJWT, searchMedication);

export default router;
