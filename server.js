const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Nitesh@123",
    database: "priceDB"
});

db.connect();

// API to get data
app.get("/products", (req, res) => {
    db.query("SELECT * FROM products", (err, result) => {
        res.json(result);
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});