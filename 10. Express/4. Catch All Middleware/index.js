// Catch-All is a way of using app.use() in express.
// When no routes match the user's requested route, we can use catch-all middleware 
// to handle the no-response situation (e.g., return a 404 error).
// This middleware should always be defined AFTER all routes.

const express = require("express");
const app = express();

// Route definitions:
app.get("/", (req, res) => {
    res.send("Welcome to home page");
});

app.get("/about", (req, res) => {
    res.send("Welcome to about page");
});

// Catch-All Middleware (for unmatched routes):
app.use((req, res) => {
    res.status(404).send("Route not found");
});

// Server listening on port 5000:
app.listen(5000, () => {
    console.log("Server listening on port 5000");
});
