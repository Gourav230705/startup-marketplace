const Startup = require("../models/Startup");

// Founder: create startup
exports.createStartup = async (req, res) => {
  try {
    const startup = await Startup.create({
      ...req.body,
      founder: req.user.id,
    });

    res.status(201).json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Founder: get own startups
exports.getMyStartups = async (req, res) => {
  try {
    const startups = await Startup.find({ founder: req.user.id });
    res.json(startups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Founder: update startup
exports.updateStartup = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);

    if (!startup)
      return res.status(404).json({ message: "Startup not found" });

    if (startup.founder.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    const updated = await Startup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Founder: delete startup
exports.deleteStartup = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);

    if (!startup)
      return res.status(404).json({ message: "Startup not found" });

    if (startup.founder.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    await startup.deleteOne();
    res.json({ message: "Startup deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Investor: browse approved startups
exports.getApprovedStartups = async (req, res) => {
  try {
    const { industry, stage } = req.query;

    let filter = { approved: true };
    if (industry) filter.industry = industry;
    if (stage) filter.stage = stage;

    const startups = await Startup.find(filter).populate(
      "founder",
      "name email"
    );

    res.json(startups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Public: get single startup
exports.getStartupById = async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id).populate(
      "founder",
      "name email"
    );

    if (!startup || !startup.approved)
      return res.status(404).json({ message: "Startup not found" });

    res.json(startup);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
