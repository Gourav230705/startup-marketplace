const Startup = require("../models/Startup");
const User = require("../models/User");

// View all startups
exports.getAllStartups = async (req, res) => {
  try {
    const startups = await Startup.find().populate(
      "founder",
      "name email"
    );
    res.json(startups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Approve startup
exports.approveStartup = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);

    if (!startup)
      return res.status(404).json({ message: "Startup not found" });

    startup.approved = true;
    await startup.save();

    res.json({ message: "Startup approved" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// View users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Block user
exports.blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    user.isBlocked = true;
    await user.save();

    res.json({ message: "User blocked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
