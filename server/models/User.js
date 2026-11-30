const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      match: [/^\d{10}$/, "Phone must contain exactly 10 digits"]
    },
    address: { type: String, trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
