const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const students = [
  {
    username: "student",
    password: "12345"
  }
];

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = students.find(
    s => s.username === username && s.password === password
  );

  if (user) {
    res.json({
      success: true,
      message: "Login Successful"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Username or Password"
    });
  }
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});