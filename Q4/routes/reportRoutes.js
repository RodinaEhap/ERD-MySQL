const express = require("express");
const router = express.Router();
const report = require("../controllers/reportController");
router.get("/total-sold", report.getTotalSold);
router.get("/highest-stock", report.getHighestStock);
router.get("/suppliers-f", report.getSuppliersF);
router.get("/unsold-products", report.getUnsoldProducts);
router.get("/sales-details", report.getSalesDetails);
module.exports = router;
