//Q3.............................................................................................................
const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "retail_store",
});
db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed:", err.message);
    return;
  }
  console.log("Connected to Retail Store Database!");
});
module.exports = db;