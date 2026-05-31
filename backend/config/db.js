const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Finance@123",
    database: "ecommerce"
});

db.connect((err) => {
    if (err) {
        console.log("DB error:", err);
    } else {
        console.log("MySQL Connected successfully");
    }
});

module.exports = db;