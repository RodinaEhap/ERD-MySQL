const mysql = require("mysql2/promise");
const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", 
  database: "retail_store_db",
  waitForConnections: true,
  connectionLimit: 10,
});
async function dbQuery(sql, params = []) {
  const [rows] = await pool.query(sql, params);
  return rows;
}
module.exports = { dbQuery };
