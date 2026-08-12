const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req, res) => {
  const { ProductID, QuantitySold, SaleDate } = req.body;
  const sql =
    "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)";
  db.query(sql, [ProductID, QuantitySold, SaleDate], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res
      .status(201)
      .json({ message: "Sale recorded successfully", saleId: result.insertId });
  });
});

router.get("/", (req, res) => {
  const sql = "SELECT * FROM Sales";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

router.get("/product/:productId", (req, res) => {
  const sql = "SELECT * FROM Sales WHERE ProductID = ?";
  db.query(sql, [req.params.productId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

module.exports = router;
