const mongoose = require("mongoose");
const User = require("../models/User");

function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

function sendError(res, error) {
  if (error.code === 11000) {
    return res.status(409).json({ message: "That email is already registered" });
  }
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }
  console.error(error);
  return res.status(500).json({ message: "Server error" });
}

exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    sendError(res, error);
  }
};

exports.getUsers = async (_req, res) => {
  try {
    res.status(200).json(await User.find().sort({ createdAt: -1 }));
  } catch (error) {
    sendError(res, error);
  }
};

exports.getUser = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    sendError(res, error);
  }
};

exports.updateUser = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    sendError(res, error);
  }
};

exports.deleteUser = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ message: "User deleted" });
  } catch (error) {
    sendError(res, error);
  }
};
