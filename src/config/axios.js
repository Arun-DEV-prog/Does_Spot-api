// Axios configuration
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const doseSpotAxios = axios.create({
  baseURL: process.env.DOSESPOT_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
