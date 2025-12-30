// Provider login for authentication and JWT issuance
export const providerLogin = async (req, res) => {
  // In production, validate against EHR user DB or SSO. Here, mock validation.
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }
  // Mock: Accept any username/password for now
  // TODO: Integrate with EHR authentication if available
  const providerPayload = {
    username,
    role: "provider",
    // Add more provider info as needed
  };
  const token = jwt.sign(providerPayload, process.env.JWT_SECRET, {
    expiresIn: "8h",
  });
  res.json({ jwt: token, provider: providerPayload });
};
// Auth controller

import { doseSpotAxios } from "../config/axios.js";
import jwt from "jsonwebtoken";

export const getDoseSpotToken = async (req, res) => {
  try {
    const response = await doseSpotAxios.post("/oauth/token", {
      client_id: process.env.DOSESPOT_CLIENT_ID,
      client_secret: process.env.DOSESPOT_CLIENT_SECRET,
      grant_type: "client_credentials",
    });

    // Example: create a JWT for the user (customize payload as needed)
    const userPayload = {
      clientId: process.env.DOSESPOT_CLIENT_ID,
      // Add more user info as needed
    };
    const token = jwt.sign(userPayload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({
      doseSpot: response.data,
      jwt: token,
    });
  } catch (err) {
    res.status(500).json({ error: "Auth failed", details: err.message });
  }
};
