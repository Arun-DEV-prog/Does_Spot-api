// Patient routes

import express from "express";
import { createPatient } from "../controllers/patient.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.post("/", authenticateJWT, createPatient);

export default router;
