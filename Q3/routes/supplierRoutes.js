const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
  const sql = "SELECT * FROM Suppliers";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

router.get("/:id", (req, res) => {
  const sql = "SELECT * FROM Suppliers WHERE SupplierID = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0)
      return res.status(404).json({ message: "Supplier not found" });
    res.status(200).json(results[0]);
  });
});

router.post("/", (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  const sql =
    "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)";
  db.query(sql, [SupplierName, ContactNumber], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res
      .status(201)
      .json({
        message: "Supplier created successfully",
        supplierId: result.insertId,
      });
  });
});

router.put("/:id", (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  const sql =
    "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?";
  db.query(sql, [SupplierName, ContactNumber, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Supplier not found" });
    res.status(200).json({ message: "Supplier updated successfully" });
  });
});

router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM Suppliers WHERE SupplierID = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Supplier not found" });
    res.status(200).json({ message: "Supplier deleted successfully" });
  });
});
router.post("/schema/modify-contact", (req, res) => {
  const sql = "ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json({ message: "ContactNumber modified successfully" });
  });
});
module.exports = router;
