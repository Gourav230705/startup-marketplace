const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const authRoutes = require("./routes/auth.routes");
const startupRoutes = require("./routes/startup.routes");
const adminRoutes = require("./routes/admin.routes");
const investorRoutes = require("./routes/investor.routes");

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("<h1>Startup Marketplace API running<h1/>");
});

app.use("/api/auth", authRoutes);
app.use("/api/startups", startupRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/investor", investorRoutes);








module.exports = app;
