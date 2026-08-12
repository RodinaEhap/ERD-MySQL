const express = require("express");
const productRoutes = require("./routes/productRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const saleRoutes = require("./routes/saleRoutes");
const reportRoutes = require("./routes/reportRoutes");
const app = express();
app.use(express.json());
app.use("/products", productRoutes);
app.use("/suppliers", supplierRoutes);
app.use("/sales", saleRoutes);
app.use("/reports", reportRoutes);
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
