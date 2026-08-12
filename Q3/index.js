const express = require("express");
const app = express();
app.use(express.json());
const supplierRoutes = require("./routes/supplierRoutes");
const productRoutes = require("./routes/productRoutes");
const saleRoutes = require("./routes/saleRoutes");
app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);
app.use("/sales", saleRoutes);
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
