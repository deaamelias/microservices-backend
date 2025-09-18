const jwt = require("jsonwebtoken");
const Order = require("../models/order");

async function createOrder(req, res) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(token, "jwt_secret");
    const { items, paidAmount } = req.body;

    if (!items || !items.length)
      return res.status(400).json({ message: "Items required" });
    if (!paidAmount || paidAmount <= 0)
      return res.status(400).json({ message: "Paid amount required" });

    const order = await Order.createOrder(
      decoded.id,
      decoded.name,
      items,
      paidAmount
    );

    res.json({ message: "Order created", order });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error creating order", error: err.message });
  }
}

async function getOrders(req, res) {
  try {
    const orders = await Order.getOrders();
    res.json(orders);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching orders", error: err.message });
  }
}

module.exports = { createOrder, getOrders };
