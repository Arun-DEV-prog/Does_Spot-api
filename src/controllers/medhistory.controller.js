// Medication history controller
import { doseSpotAxios } from "../config/axios.js";

export const getMedicationHistory = async (req, res) => {
  try {
    const { patientId } = req.params;
    const response = await doseSpotAxios.get(
      `/patients/${patientId}/medications`
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Failed to retrieve medication history",
        details: err.message,
      });
  }
};
