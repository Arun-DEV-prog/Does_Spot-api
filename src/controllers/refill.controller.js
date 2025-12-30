import { doseSpotAxios } from "../config/axios.js";

export const approveRefill = async (req, res) => {
  try {
    const { refillId } = req.params;
    const { Refills, Comment, EffectiveDate } = req.body;
    const response = await doseSpotAxios.post(`/refills/${refillId}/approve`, {
      Refills,
      Comment,
      EffectiveDate,
    });
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Refill approval failed", details: err.message });
  }
};

export const denyRefill = async (req, res) => {
  try {
    const { refillId } = req.params;
    const { Comment, EffectiveDate } = req.body;
    const response = await doseSpotAxios.post(`/refills/${refillId}/deny`, {
      Comment,
      EffectiveDate,
    });
    res.json(response.data);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Refill denial failed", details: err.message });
  }
};
