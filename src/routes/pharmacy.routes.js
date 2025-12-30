// Pharmacy routes
import express from "express";
import { searchPharmacies } from "../controllers/pharmacy.controller.js";
import { authenticateJWT } from "../middleware/auth.middleware.js";

const router = express.Router();
router.get("/search", authenticateJWT, searchPharmacies);

export default router;
