// Pharmacy controller
import { doseSpotAxios } from "../config/axios.js";

export const searchPharmacies = async (req, res) => {
  try {
    const { query, zip, city, state } = req.query;
    const response = await doseSpotAxios.get("/pharmacies/search", {
      params: { query, zip, city, state },
    });
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Pharmacy search failed", details: err.message });
  }
};
