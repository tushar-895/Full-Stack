const mongoose = require("mongoose");
const Mobile = require("../models/Mobile");

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function sendError(res, error) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  return res.status(500).json({ message: "Server error" });
}

exports.createMobile = async (req, res) => {
  try {
    const mobile = await Mobile.create(req.body);
    res.status(201).json(mobile);
  } catch (error) {
    sendError(res, error);
  }
};

exports.getMobiles = async (req, res) => {
  const filter = {};
  if (req.query.brand) filter.brand = new RegExp(escapeRegex(req.query.brand), "i");
  if (req.query.category) filter.category = new RegExp(escapeRegex(req.query.category), "i");
  const price = {};
  if (req.query.minPrice !== undefined) price.$gte = Number(req.query.minPrice);
  if (req.query.maxPrice !== undefined) price.$lte = Number(req.query.maxPrice);
  if (
    Object.values(price).some((value) => !Number.isFinite(value) || value < 0)
  ) {
    return res.status(400).json({ message: "Price filters must be non-negative numbers" });
  }
  if (Object.keys(price).length) filter.price = price;

  try {
    const mobiles = await Mobile.find(filter).sort({ createdAt: -1 });
    res.status(200).json(mobiles);
  } catch (error) {
    sendError(res, error);
  }
};

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

exports.getMobile = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid mobile ID" });
  }
  try {
    const mobile = await Mobile.findById(req.params.id);
    if (!mobile) return res.status(404).json({ message: "Mobile not found" });
    res.status(200).json(mobile);
  } catch (error) {
    sendError(res, error);
  }
};

exports.updateMobile = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid mobile ID" });
  }
  try {
    const mobile = await Mobile.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!mobile) return res.status(404).json({ message: "Mobile not found" });
    res.status(200).json(mobile);
  } catch (error) {
    sendError(res, error);
  }
};

exports.deleteMobile = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid mobile ID" });
  }
  try {
    const mobile = await Mobile.findByIdAndDelete(req.params.id);
    if (!mobile) return res.status(404).json({ message: "Mobile not found" });
    res.status(200).json({ message: "Mobile deleted" });
  } catch (error) {
    sendError(res, error);
  }
};
