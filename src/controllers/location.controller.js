// Location controller
import { doseSpotAxios } from "../config/axios.js";

export const createLocation = async (req, res) => {
  const response = await doseSpotAxios.post("/locations", {
    name: req.body.name,
    address: req.body.address,
    phone: req.body.phone,
  });

  res.json(response.data);
};
