// Medication history routes
import express from "express";
import { getMedicationHistory } from "../controllers/medhistory.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.get("/:patientId", authenticateJWT, getMedicationHistory);

export default router;
