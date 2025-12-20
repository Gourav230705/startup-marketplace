const express = require("express");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const {
  addFavorite,
  getFavorites,
  removeFavorite,
  contactFounder,
} = require("../controllers/investor.controller");

const router = express.Router();

router.post(
  "/favorites/:startupId",
  auth,
  role("investor"),
  addFavorite
);

router.get("/favorites", auth, role("investor"), getFavorites);

router.delete(
  "/favorites/:startupId",
  auth,
  role("investor"),
  removeFavorite
);

router.post(
  "/contact/:startupId",
  auth,
  role("investor"),
  contactFounder
);

module.exports = router;
