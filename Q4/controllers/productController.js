const { dbQuery } = require("../config/db");
// Q2: Products CRUD
exports.createProduct = async (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  const result = await dbQuery(
    `INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)`,
    [ProductName, Price, StockQuantity, SupplierID],
  );
  res.json({ message: "Product created", id: result.insertId });
};
exports.getAllProducts = async (req, res) => {
  res.json(await dbQuery(`SELECT * FROM Products`));
};
exports.getProductById = async (req, res) => {
  res.json(
    await dbQuery(`SELECT * FROM Products WHERE ProductID = ?`, [
      req.params.id,
    ]),
  );
};
exports.updateProduct = async (req, res) => {
  const { ProductName, Price, StockQuantity, SupplierID } = req.body;
  await dbQuery(
    `UPDATE Products SET ProductName=?, Price=?, StockQuantity=?, SupplierID=? WHERE ProductID=?`,
    [ProductName, Price, StockQuantity, SupplierID, req.params.id],
  );
  res.json({ message: "Product updated" });
};
exports.deleteProduct = async (req, res) => {
  await dbQuery(`DELETE FROM Products WHERE ProductID = ?`, [req.params.id]);
  res.json({ message: "Product deleted" });
};
// Q7 & Q8
exports.updateBreadPrice = async (req, res) => {
  await dbQuery(
    `UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'`,
  );
  res.json({ message: "Bread price updated to 25.00" });
};
exports.deleteEggs = async (req, res) => {
  await dbQuery(`DELETE FROM Products WHERE ProductName = 'Eggs'`);
  res.json({ message: "Eggs product deleted" });
};
