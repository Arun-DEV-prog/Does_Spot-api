// Get all prescriptions for a patient
export const getAllPrescriptions = async (req, res) => {
  try {
    const { patientId } = req.params;
    const response = await doseSpotAxios.get(
      `/patients/${patientId}/prescriptions`
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to get prescriptions", details: err.message });
  }
};

// Get a single prescription for a patient
export const getPrescription = async (req, res) => {
  try {
    const { patientId, prescriptionId } = req.params;
    const response = await doseSpotAxios.get(
      `/patients/${patientId}/prescriptions/${prescriptionId}`
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to get prescription", details: err.message });
  }
};

// Set prescriptions as printed for a patient
export const setPrescriptionsPrinted = async (req, res) => {
  try {
    const { patientId } = req.params;
    const { prescriptionIds } = req.body; // array of prescription IDs
    const response = await doseSpotAxios.post(
      `/patients/${patientId}/prescriptions/setPrinted`,
      { prescriptionIds }
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({
        error: "Failed to set prescriptions as printed",
        details: err.message,
      });
  }
};
// Prescription controller
import { doseSpotAxios } from "../config/axios.js";

export const createPrescription = async (req, res) => {
  try {
    const { patientId, ...prescriptionData } = req.body;
    // POST to DoseSpot free text supply prescription endpoint
    const response = await doseSpotAxios.post(
      `/patients/${patientId}/prescriptions/supply/freetext`,
      prescriptionData
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Prescription creation failed", details: err.message });
  }
};
