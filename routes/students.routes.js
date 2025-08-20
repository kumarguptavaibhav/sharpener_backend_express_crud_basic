const express = require("express");
const router = express.Router();
const students = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

router.get("/", (req, res) => {
  const students_name = students.map((obj) => obj.name).join(",");
  res.send(`Students: ${students_name}`);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const students_name = students.filter((obj) => obj.id === id);
  if (!students_name) {
    res.send("Student not found");
  }
  const name = students_name.map((obj) => obj.name).join(",");
  res.send(`Student: ${name}`);
});

module.exports = router;
