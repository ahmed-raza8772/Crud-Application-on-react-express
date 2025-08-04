// server.js

import express from "express";
import cors from "cors";
import mysql from "mysql";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allow frontend to talk to backend
app.use(express.json()); // Parse incoming JSON

// MySQL Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // use your MySQL password if set
  database: "practice", // must match your DB name
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("✅ MySQL Connected!");
});

// POST route to add student
app.post("/add-student", (req, res) => {
  const { name, fname, email, date } = req.body;

  const sql =
    "INSERT INTO students (sName, sFName, sEmail, sDate) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, fname, email, date], (err) => {
    if (err) {
      console.error("❌ Error inserting data:", err);
      return res.status(500).send("Server error while adding student");
    }

    res.send("✅ Student added successfully!");
  });
});
app.put("/update-student/:id", (req, res) => {
  const id = req.params.id;
  const { name, fname, email, date } = req.body;

  if (!id) {
    return res.status(400).json({ message: "Missing student ID" });
  }

  let updates = [];
  let values = [];

  if (name) {
    updates.push("sName = ?");
    values.push(name);
  }
  if (fname) {
    updates.push("sFName = ?");
    values.push(fname);
  }
  if (email) {
    updates.push("sEmail = ?");
    values.push(email);
  }
  if (date) {
    updates.push("sDate = ?");
    values.push(date);
  }

  if (updates.length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  const sql = `UPDATE students SET ${updates.join(", ")} WHERE sId = ?`;
  values.push(id); // student ID for WHERE clause

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Error updating student:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "✅ Student updated successfully!" });
  });
});

app.get("/students", (req, res) => {
  const query = "SELECT * FROM students";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching data:", err);
      res.status(500).send("Server error");
      return;
    }

    res.json(results);
  });
});

app.delete("/delete-student/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM students WHERE sId = ?";

  db.query(sql, [id], (err) => {
    if (err) {
      console.error("Error deleting data:", err);
      res.status(500).send("Server error");
      return;
    }

    res.json({ message: "✅ Student Deleted successfully!" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
