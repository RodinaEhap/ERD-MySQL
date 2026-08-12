const { dbQuery } = require("../config/db");

// Q3: Suppliers CRUD
exports.createSupplier = async (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  const result = await dbQuery(
    `INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)`,
    [SupplierName, ContactNumber],
  );
  res.json({ message: "Supplier created", id: result.insertId });
};
exports.getAllSuppliers = async (req, res) => {
  res.json(await dbQuery(`SELECT * FROM Suppliers`));
};
exports.updateSupplier = async (req, res) => {
  const { SupplierName, ContactNumber } = req.body;
  await dbQuery(
    `UPDATE Suppliers SET SupplierName=?, ContactNumber=? WHERE SupplierID=?`,
    [SupplierName, ContactNumber, req.params.id],
  );
  res.json({ message: "Supplier updated" });
};
exports.deleteSupplier = async (req, res) => {
  await dbQuery(`DELETE FROM Suppliers WHERE SupplierID = ?`, [req.params.id]);
  res.json({ message: "Supplier deleted" });
};
