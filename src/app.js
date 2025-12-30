// Entry point for the application
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import providerRoutes from "./routes/provider.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import locationRoutes from "./routes/location.routes.js";
import medicationRoutes from "./routes/medication.routes.js";

import prescriptionRoutes from "./routes/prescription.routes.js";
import refillRoutes from "./routes/refill.routes.js";
import pharmacyRoutes from "./routes/pharmacy.routes.js";
import medHistoryRoutes from "./routes/medhistory.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/medications", medicationRoutes);
app.use("/api/prescriptions", prescriptionRoutes);

app.use("/api/refills", refillRoutes);
app.use("/api/pharmacies", pharmacyRoutes);
app.use("/api/medhistory", medHistoryRoutes);

console.log("JWT_SECRET:", process.env.JWT_SECRET);

export default app;
