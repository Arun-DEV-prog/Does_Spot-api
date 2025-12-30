// Server setup and initialization

import app from "./app.js";

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`DoseSpot Integration running on port ${PORT}`);
});
