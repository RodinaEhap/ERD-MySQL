const express = require("express");
const router = express.Router();
const sale = require("../controllers/saleController");
router.post("/", sale.createSale);
router.get("/", sale.getAllSales);
router.get("/product/:productId", sale.getSalesByProduct);
module.exports = router;
