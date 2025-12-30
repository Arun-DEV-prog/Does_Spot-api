// Auth routes

import express from "express";
import {
  getDoseSpotToken,
  providerLogin,
} from "../controllers/auth.controller.js";

const router = express.Router();
router.post("/token", getDoseSpotToken);
router.post("/provider-login", providerLogin);

export default router;
