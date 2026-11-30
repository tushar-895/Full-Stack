const mongoose = require("mongoose");
const Order = require("../models/Order");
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

async function restoreStock(reservations) {
  while (reservations.length) {
    const reservation = reservations[0];
    await Mobile.updateOne(
      { _id: reservation.mobileId },
      { $inc: { stock: reservation.quantity } }
    );
    reservations.shift();
  }
}

exports.createOrder = async (req, res) => {
  const reservations = [];
  try {
    const { items } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Add at least one item" });
    }

    const quantities = new Map();
    for (const item of items) {
      if (!isValidId(item.mobileId)) {
        return res.status(400).json({ message: "Invalid mobile ID in order" });
      }
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({ message: "Quantity must be a positive whole number" });
      }
      quantities.set(
        item.mobileId,
        (quantities.get(item.mobileId) || 0) + item.quantity
      );
    }

    // Reserve inventory atomically and use current database prices.
    const verifiedItems = [];
    for (const [mobileId, quantity] of quantities) {
      const mobile = await Mobile.findOneAndUpdate(
        { _id: mobileId, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } },
        { new: true, runValidators: true }
      );
      if (!mobile) {
        await restoreStock(reservations);
        const exists = await Mobile.exists({ _id: mobileId });
        if (!exists) {
          return res.status(404).json({ message: `Mobile ${mobileId} was not found` });
        }
        return res.status(400).json({ message: "A mobile does not have enough stock" });
      }
      reservations.push({ mobileId, quantity });
      verifiedItems.push({
        mobileId: mobile._id,
        model: `${mobile.brand} ${mobile.model}`,
        price: mobile.price,
        quantity
      });
    }

    const totalAmount = verifiedItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    const order = await Order.create({
      customerName: req.body.customerName,
      email: req.body.email,
      phone: req.body.phone,
      address: req.body.address,
      items: verifiedItems,
      totalAmount
    });
    res.status(201).json(order);
  } catch (error) {
    try {
      await restoreStock(reservations);
    } catch (restoreError) {
      console.error("Could not restore reserved stock:", restoreError);
      return res.status(500).json({ message: "Order failed and stock could not be restored" });
    }
    sendError(res, error);
  }
};

exports.getOrders = async (_req, res) => {
  try {
    res.status(200).json(await Order.find().sort({ createdAt: -1 }));
  } catch (error) {
    sendError(res, error);
  }
};

exports.getOrder = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    sendError(res, error);
  }
};

exports.updateOrder = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    sendError(res, error);
  }
};

exports.deleteOrder = async (req, res) => {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order ID" });
  }
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json({ message: "Order deleted" });
  } catch (error) {
    sendError(res, error);
  }
};
