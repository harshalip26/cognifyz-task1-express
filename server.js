const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// View Engine
app.set("view engine", "ejs");

// Home Page Route
app.get("/", (req, res) => {
    res.render("index");
});

// Form Submit Route
app.post("/submit", (req, res) => {

    const { username, email } = req.body;

    res.render("result", {
        name: username,
        email: email
    });
});

// About Route (Extra enhancement)
app.get("/about", (req, res) => {
    res.send("<h2>This is Enhanced Task 1 Server App</h2>");
});

// Server Start
app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});
