// Catch-All Application Level Middlewares in Node.js (Express)

// These are middlewares applied to the entire application.
// They are not bound to a specific route — they run for EVERY incoming request
// that passes through the app (unless stopped earlier).
// Useful for logging, authentication checks, request parsing, etc.
// app.use() applies the middleware globally for all routes.

const express = require("express");
const app = express();

// Example: Logging middleware that runs for ALL requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // forward request to next handler
});

// Example: Middleware to parse JSON body (built-in in express)
// 🔹 express.json() parses incoming requests with JSON payloads.
// 🔹 It converts raw JSON (e.g. '{"name":"Dharmaj"}') into a JS object.
// 🔹 After this, we can access data directly with req.body.
// Without this middleware, req.body will be undefined for JSON inputs.
app.use(express.json());

// Example: Middleware for authentication (dummy check)
app.use((req, res, next) => {
    if (req.body.isAuthenticated === true) {
        next();
    } else {
        res.status(401).json({  // better to use 401 for Unauthorized
            success: false,
            message: "User not authenticated"
        });
    }
});

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.listen(5000, () => {
    console.log("App listening on port 5000");
});
