const mongoose = require("mongoose");

const mobileSchema = new mongoose.Schema({
  brand: { type: String, required: true, trim: true },
  model: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  ram: { type: String, default: "" },
  storage: { type: String, default: "" },
  color: { type: String, default: "" },
  image: { type: String, default: "" },
  description: { type: String, default: "" },
  stock: { type: Number, default: 0, min: 0 },
  category: { type: String, default: "Smartphone" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Mobile", mobileSchema);
