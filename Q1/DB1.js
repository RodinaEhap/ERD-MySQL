//Q1.............................................................................................................
const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "musicana_db",
});

db.connect((err) => {
  if (err) {
    console.log("ERR", err.message);
    return;
  }
  console.log("DONE");

  db.query("SELECT * FROM Musician", (err, results) => {
    if (err) console.log("ERR", err.message);
    else console.log(results);
    db.end();
  });
});
