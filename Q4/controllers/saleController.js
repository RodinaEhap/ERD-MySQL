const { dbQuery } = require("../config/db");
// Q4: Sales Management
exports.createSale = async (req, res) => {
  const { ProductID, QuantitySold, SaleDate } = req.body;
  const result = await dbQuery(
    `INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)`,
    [ProductID, QuantitySold, SaleDate],
  );
  res.json({ message: "Sale recorded", id: result.insertId });
};
exports.getAllSales = async (req, res) => {
  res.json(await dbQuery(`SELECT * FROM Sales`));
};
exports.getSalesByProduct = async (req, res) => {
  res.json(
    await dbQuery(`SELECT * FROM Sales WHERE ProductID = ?`, [
      req.params.productId,
    ]),
  );
};
