const Product = require("../models/product");

async function getProducts(req, res) {
  try {
    const products = await Product.getAllProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addProduct(req, res) {
  try {
    const { name, price, stock, code } = req.body;
    if (!name || price == null || stock == null || !code) {
      return res
        .status(400)
        .json({ error: "Name, price, stock, and code are required" });
    }
    await Product.createProduct(name, price, stock, code);
    res.json({ message: "Product created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const result = await Product.deleteProduct(id);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Produk tidak ditemukan" });
    }
    res.json({ message: "Produk dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, stock } = req.body;

    if (!name || stock == null) {
      return res.status(400).json({ error: "Name dan stock wajib diisi" });
    }

    await Product.updateProduct(id, name, stock);
    res.json({ message: "Produk berhasil diupdate" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getProducts, addProduct, updateProduct, deleteProduct };
