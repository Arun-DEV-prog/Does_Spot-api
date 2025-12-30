// Provider controller
import { doseSpotAxios } from "../config/axios.js";

export const createProvider = async (req, res) => {
  try {
    const response = await doseSpotAxios.post("/providers", {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      npi: req.body.npi,
      email: req.body.email,
      role: "Prescriber",
    });

    res.json(response.data);
  } catch (err) {
    res.status(500).json(err.response?.data || err.message);
  }
};
