const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;   // use the setting if given, else 3000

app.get("/health", (req, res) => {
  res.json({ status: "ok" });            // the reply we send back
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
