// 1. Getting Request Headers --> Can be done by using req.headers["key"]. This key is the name of the header we want to extract from the request

// 2. Setting Response Headers --> For this, we use res.set() method by express. Here we can pass single or object of headers we want to send in response to the client.

const express = require("express");
const app = express();

// Routes:
app.get("/", (req, res) => {
    const bearerToken = req.headers["authorization"]; // Extract request header
    if (bearerToken === "&!@#^(@!(&") {
        res.send("Valid User");
    } else {
        res.status(401).send("Unauthorized User");
    }
});

app.get("/setheader", (req, res) => {
    res.set({
        "Content-Type": "application/json",
        "custom-header": "my-header"
    }).send(JSON.stringify({ message: "Response with custom headers" }));
});

// Server Listening on 5000:
app.listen(5000, () => {
    console.log("Listening on port 5000");
});
