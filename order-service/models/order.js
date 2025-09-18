const db = require("../config/db");

/**
 * @param {number} userId
 * @param {string} cashierName
 * @param {Array} items
 * @param {number} paidAmount
 */
async function createOrder(userId, cashierName, items, paidAmount) {
  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const [product] = await db.query("SELECT * FROM products WHERE id = ?", [
      item.productId,
    ]);
    if (!product.length) throw new Error(`Product ${item.productId} not found`);

    const subtotal = product[0].price * item.quantity;
    total += subtotal;

    orderItems.push({
      productId: item.productId,
      productName: product[0].name,
      quantity: item.quantity,
      price: product[0].price,
      subtotal,
    });
  }

  const change = paidAmount - total;

  const [result] = await db.query(
    "INSERT INTO orders (user_id, cashier, total, payment_type, paid_amount, `change`) VALUES (?, ?, ?, ?, ?, ?)",
    [userId, cashierName, total, "CASH", paidAmount, change]
  );

  const orderId = result.insertId;

  for (const item of orderItems) {
    await db.query(
      "INSERT INTO order_items (order_id, product_id, product_name, quantity, price, subtotal) VALUES (?, ?, ?, ?, ?, ?)",
      [
        orderId,
        item.productId,
        item.productName,
        item.quantity,
        item.price,
        item.subtotal,
      ]
    );
  }

  return { orderId, total, paidAmount, change, items: orderItems };
}

async function getOrders() {
  const [orders] = await db.query(
    "SELECT * FROM orders ORDER BY created_at DESC"
  );
  for (const order of orders) {
    const [items] = await db.query(
      "SELECT * FROM order_items WHERE order_id = ?",
      [order.id]
    );
    order.items = items;
  }
  return orders;
}

module.exports = { createOrder, getOrders };
