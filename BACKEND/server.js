const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
 app.use(cors(({
   origin: "http://localhost:5173", credentials: true
 })));
app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "2009",
  database: "students",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to database.");
  }
});

// Add Student
app.post("/add_students", (req, res) => {
  const { name, subject, mark } = req.body;
  const sql = "INSERT INTO students (name, subject, mark) VALUES (?, ?, ?)";
  db.query(sql, [name, subject, mark], (err, result) => {
    if (err) {
      console.error("Error inserting student:", err);
      res.status(500).send("Error inserting student");
    } else {
      res.status(200).send("Student added successfully");
    }
  });
});

//  Get All Students
app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching students:", err);
      res.status(500).send("Error fetching students");
    } else {
      res.status(200).json(result);
    }
  });
});

// Update Student by ID
app.put("/update_students/:id", (req, res) => {
  const { id } = req.params;
  const { name, subject, mark } = req.body;
  const sql = "UPDATE students SET name=?, subject=?, mark=? WHERE id=?";
  db.query(sql, [name, subject, mark, id], (err, result) => {
    if (err) {
      console.error("Error updating student:", err);
      res.status(500).send("Error updating student");
    } else {
      res.status(200).send("Student updated successfully");
    }
  });
});

// Delete Student by ID
app.delete("/delete_students/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM students WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting student:", err);
      res.status(500).send("Error deleting student");
    } else {
      res.status(200).send("Student deleted successfully");
    }
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});