require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDatabase = require("./config/database");
const analyzeRoute = require("./routes/analyzeRoute");
const reportRoutes = require("./routes/reportRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const compareRoutes = require("./routes/compareRoutes");

const app = express();

connectDatabase();

app.use(cors());
app.use(express.json());
app.use("/api", analyzeRoute);
app.use("/api/reports", reportRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/compare", compareRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
