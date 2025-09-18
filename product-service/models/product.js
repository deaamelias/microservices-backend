const db = require("../config/db");

async function getAllProducts() {
  const [rows] = await db.query("SELECT * FROM products");
  return rows;
}

async function createProduct(name, price, stock, code) {
  const [result] = await db.query(
    "INSERT INTO products (name, price, stock, code) VALUES (?, ?, ?, ?)",
    [name, price, stock, code]
  );
  return result;
}

async function deleteProduct(id) {
  const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
  return result;
}

async function updateProduct(id, name, stock) {
  const [result] = await db.query(
    "UPDATE products SET name = ?, stock = ? WHERE id = ?",
    [name, stock, id]
  );
  return result;
}

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
