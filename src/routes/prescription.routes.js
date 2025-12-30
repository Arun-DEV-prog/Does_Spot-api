// Prescription routes

import express from "express";
import {
  createPrescription,
  getAllPrescriptions,
  getPrescription,
  setPrescriptionsPrinted,
} from "../controllers/prescription.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();

// Create a free text supply prescription
router.post("/", authenticateJWT, createPrescription);

// Get all prescriptions for a patient
router.get("/patient/:patientId", authenticateJWT, getAllPrescriptions);

// Get a single prescription for a patient
router.get(
  "/patient/:patientId/:prescriptionId",
  authenticateJWT,
  getPrescription
);

// Set prescriptions as printed for a patient
router.post(
  "/patient/:patientId/setPrinted",
  authenticateJWT,
  setPrescriptionsPrinted
);

export default router;
