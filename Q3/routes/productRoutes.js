const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const sql = "SELECT * FROM Products";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

router.get("/:id", (req, res) => {
  const sql = "SELECT * FROM Products WHERE ProductID = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Product not found" });
    res.status(200).json(results[0]);
  });
});

router.post("/", (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const sql =
    "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)";
  db.query(
    sql,
    [ProductName, Price, StockQuantity, SupplierID],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({
          message: "Product created successfully",
          productId: result.insertId,
        });
    },
  );
});

router.put("/:id", (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const sql =
    "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?";
  db.query(
    sql,
    [ProductName, Price, StockQuantity, SupplierID, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Product not found" });
      res.status(200).json({ message: "Product updated successfully" });
    },
  );
});

router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM Products WHERE ProductID = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ message: "Product deleted successfully" });
  });
});
// Q5: Schema Modifications
router.post("/schema/add-category", (req, res) => {
  const sql = "ALTER TABLE Products ADD COLUMN Category VARCHAR(100)";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: "Category column added successfully" });
  });
});

router.post("/schema/remove-category", (req, res) => {
  const sql = "ALTER TABLE Products DROP COLUMN Category";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: "Category column removed successfully" });
  });
});

router.post("/schema/notnull-productname", (req, res) => {
  const sql = "ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: "ProductName set to NOT NULL successfully" });
  });
});
module.exports = router;
