// Middlewares are functions that get executed before the request reaches the final route handler.
// They have access to req, res, and the next() function.
// They are mainly used for logging, authentication, validation, error handling, etc.

// Example: logging client data on every request.
const express = require("express");
const app = express();


// 1. Inline Middleware Declaration (inside route)
// We can define multiple middleware functions directly in the route itself.
//Note: We use next() method from a middleware to pass the call to next handler/middleware
app.get("/",
    (req, res, next) => {
        console.log("First Middleware");
        next(); // pass control to next middleware/handler
    },
    (req, res, next) => {
        console.log("Second Middleware");
        next(); // Pass control to next middleware/handler
    },
    (req, res) => {
        res.send("Request Ended by main handler");
    }
);


// 2. Passing middleware functions:
// We can define functions seperately and call them in the main route handler instead of writing inline middleware logic
const middleware1 = (req, res, next) => {
    console.log("This is middleware 1");
    next();
}

const middleware2 = (req, res, next) => {
    console.log("This is middleware2");
    next();
}

app.get("/route1", middleware1, middleware2, (req, res) => {
    res.send("Request ended by main handler");
});


// 3. Passing middleware functions as array:
// We can also pass array of the middleware functions 
const mw1 = (req, res, next) => {
    console.log("This is middleware 1");
    next();
}

const mw2 = (req, res, next) => {
    console.log("This is middleware2");
    next();
}

app.get("/route2", [mw1, mw2], (req, res) => {
    res.send("Request ended by main handler");
});
