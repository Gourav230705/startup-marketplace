const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const authRoutes = require("./routes/auth.routes");

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("<h1>Startup Marketplace API running<h1/>");
});

app.use("/api/auth", authRoutes);


module.exports = app;
