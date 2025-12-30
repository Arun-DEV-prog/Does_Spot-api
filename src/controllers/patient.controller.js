// Patient controller
import { doseSpotAxios } from "../config/axios.js";

export const createPatient = async (req, res) => {
  const response = await doseSpotAxios.post("/patients", {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    gender: req.body.gender,
    dateOfBirth: req.body.dob,
    address: req.body.address,
  });

  res.json(response.data);
};
