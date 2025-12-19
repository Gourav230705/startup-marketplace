const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const {
  createStartup,
  getMyStartups,
  updateStartup,
  deleteStartup,
  getApprovedStartups,
  getStartupById,
} = require("../controllers/startup.controller");

const router = express.Router();

// Founder routes
router.post("/", auth, role("founder"), createStartup);
router.get("/my", auth, role("founder"), getMyStartups);
router.put("/:id", auth, role("founder"), updateStartup);
router.delete("/:id", auth, role("founder"), deleteStartup);

// Investor / Public routes
router.get("/", getApprovedStartups);
router.get("/:id", getStartupById);

module.exports = router;
