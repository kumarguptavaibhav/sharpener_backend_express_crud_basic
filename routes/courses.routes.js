const express = require("express");
const router = express.Router();
const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];

router.get("/", (req, res) => {
  const students_name = courses.map((obj) => obj.name).join(",");
  res.send(`Courses: ${students_name}`);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const students_name = courses.filter((obj) => obj.id === id);
  if (!students_name) {
    res.send("Course not found");
  }
  const name = students_name.map((obj) => obj.name).join(",");
  const description = students_name.map((obj) => obj.description).join(",");
  res.send(`Course: ${name}, Description: ${description}`);
});

module.exports = router;
