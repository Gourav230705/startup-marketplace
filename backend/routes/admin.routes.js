const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const {
  getAllStartups,
  approveStartup,
  getAllUsers,
  blockUser,
} = require("../controllers/admin.controller");

const router = express.Router();

router.get("/startups", auth, role("admin"), getAllStartups);
router.put("/startups/:id/approve", auth, role("admin"), approveStartup);

router.get("/users", auth, role("admin"), getAllUsers);
router.put("/users/:id/block", auth, role("admin"), blockUser);

module.exports = router;
