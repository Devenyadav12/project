const axios = require("axios");
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Nitesh@123",
    database: "priceDB"
});

db.connect();

axios.get("https://fakestoreapi.com/products")
.then(res => {

    res.data.forEach(p => {
        db.query(
            "INSERT INTO products (name, price, image) VALUES (?, ?, ?)",
            [p.title, Math.round(p.price * 80), p.image]
        );
    });

    console.log("Data Inserted ✅");
});