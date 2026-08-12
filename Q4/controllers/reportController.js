const { dbQuery } = require("../config/db");
// Q9: Total quantity sold for each product
exports.getTotalSold = async (req, res) => {
  res.json(
    await dbQuery(`
        SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalSold
        FROM Products p LEFT JOIN Sales s ON p.ProductID = s.ProductID
        GROUP BY p.ProductID, p.ProductName
    `),
  );
};
// Q10: Highest stock product
exports.getHighestStock = async (req, res) => {
  res.json(
    await dbQuery(`SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1`),
  );
};
// Q11: Suppliers starting with F
exports.getSuppliersF = async (req, res) => {
  res.json(
    await dbQuery(`SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'`),
  );
};
// Q12: Products never sold
exports.getUnsoldProducts = async (req, res) => {
  res.json(
    await dbQuery(`
        SELECT p.* FROM Products p 
        LEFT JOIN Sales s ON p.ProductID = s.ProductID 
        WHERE s.SaleID IS NULL
    `),
  );
};
// Q13: Sales details with JOIN
exports.getSalesDetails = async (req, res) => {
  res.json(
    await dbQuery(`
        SELECT p.ProductName, s.QuantitySold, s.SaleDate 
        FROM Sales s INNER JOIN Products p ON s.ProductID = p.ProductID
    `),
  );
};
