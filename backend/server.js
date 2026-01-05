const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "medistock_db" 
});


app.post("/add-medicine", (req, res) => {
  const { name, quantity, expiry_date } = req.body;
  

  const sql = "INSERT INTO medicines (name, quantity, expiry_date) VALUES (?, ?, ?)";
  
  db.query(sql, [name, quantity, expiry_date], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    return res.json({ message: "Success" });
  });
});


app.get("/medicines", (req, res) => {
  db.query("SELECT * FROM medicines", (err, result) => {
    if (err) return res.status(500).json(err);
    return res.json(result);
  });
});

app.listen(5000, () => console.log("Backend running on port 5000"));