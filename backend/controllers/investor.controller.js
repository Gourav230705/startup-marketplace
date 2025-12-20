const Favorite = require("../models/Favorite");
const Contact = require("../models/Contact");

// Add to favorites
exports.addFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.create({
      user: req.user.id,
      startup: req.params.startupId,
    });
    res.status(201).json(favorite);
  } catch (error) {
    if (error.code === 11000)
      return res.status(400).json({ message: "Already in favorites" });

    res.status(500).json({ message: error.message });
  }
};

// Get favorites
exports.getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).populate(
      "startup"
    );
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove favorite
exports.removeFavorite = async (req, res) => {
  try {
    await Favorite.findOneAndDelete({
      user: req.user.id,
      startup: req.params.startupId,
    });
    res.json({ message: "Removed from favorites" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Contact founder
exports.contactFounder = async (req, res) => {
  try {
    const contact = await Contact.create({
      investor: req.user.id,
      startup: req.params.startupId,
      message: req.body.message,
    });
    res.status(201).json({ message: "Message sent to founder" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
