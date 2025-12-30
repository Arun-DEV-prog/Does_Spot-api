// Medication controller
import { doseSpotAxios } from "../config/axios.js";

export const searchMedication = async (req, res) => {
  const response = await doseSpotAxios.get("/medications/search", {
    params: { query: req.query.q },
  });

  res.json(response.data);
};
