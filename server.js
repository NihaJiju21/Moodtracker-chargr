const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root8585",   // your mysql password
  database: "moodtracker"
});

db.connect(err => {
  if (err) {
    console.log("DB connection failed", err);
  } else {
    console.log("MySQL connected ✅");
  }
});

// POST mood
app.post("/mood", (req, res) => {
  const { mood } = req.body;

  const sql = "INSERT INTO mood_logs (mood_state) VALUES (?)";

  db.query(sql, [mood], (err, result) => {
    if (err) return res.json(err);

    res.json({
      message: "Mood saved successfully 🚀",
      id: result.insertId
    });
  });
});

// GET history
app.get("/mood", (req, res) => {
  const sql = "SELECT * FROM mood_logs ORDER BY log_date DESC";

  db.query(sql, (err, results) => {
    if (err) return res.json(err);

    res.json(results);
  });
});

// server
app.listen(5000, () => {
  console.log("Backend running 🚀 on port 5000");
});