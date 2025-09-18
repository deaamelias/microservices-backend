const express = require("express");
const cors = require("cors");
const app = express();
const productRoutes = require("./routes/product");

app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Product service running on port ${PORT}`);
});
