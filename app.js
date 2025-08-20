const express = require("express");
const app = express();
const port = 3000;
const courseRoute = require("./routes/courses.routes");
const studentRoute = require("./routes/students.routes");

app.get("/", (req, res) => {
  res.send("Welcome to the Student & Course Portal API!");
});
app.use("/students", studentRoute);
app.use("/courses", courseRoute);
app.use((req, res, next) => {
  res.status(404).send("Page not found");
});
app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
