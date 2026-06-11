const express = require("express");
const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "API Running" });
});

// IT Admin endpoint
app.get("/dns-check", (req, res) => {
  res.json({
    domain: "adenikeadetokun.com",
    A_record: "Configured",
    SSL: "Active",
    status: "Healthy"
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
