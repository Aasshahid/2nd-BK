const express = require("express");
const app = express();

app.use(express.json());

app.post("/result", (req, res) => {
  const { name, marks } = req.body;

  const total = marks.reduce((sum, m) => sum + m, 0);
  const percentage = total / marks.length;

  let grade;
  if (percentage >= 90) grade = "A";
  else if (percentage >= 75) grade = "B";
  else if (percentage >= 50) grade = "C";
  else grade = "Fail";

  res.json({
    studentName: name,
    marks,
    totalMarks: total,
    percentage,
    grade
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
