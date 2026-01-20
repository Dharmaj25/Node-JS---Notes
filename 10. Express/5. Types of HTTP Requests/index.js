// HTTP methods define the type of action the client wants to perform on a resource.
// Commonly used methods: GET, POST, PUT, DELETE, PATCH.

const express = require("express");
const app = express();

// Using json-parser to parse the body for all requests:
app.use(express.json());

// 1. GET → Retrieve data (Read-only, no body needed).
app.get("/users", (req, res) => {
    res.json({ message: "Fetching all users" });
});

// 2. POST → Send data to server (Create new resource). Data is sent in body
app.post("/users", (req, res) => {
    let requestBody = req.body;
    console.log("Received user:", requestBody);
    res.json({ message: "Creating a new user", data: requestBody });
});

// 3. PUT → Update/replace entire resource.
app.put("/users/:id", (req, res) => {
    res.json({ message: `Replacing user with ID ${req.params.id}` });
});

// 4. PATCH → Update/modify part of a resource.
app.patch("/users/:id", (req, res) => {
    res.json({ message: `Updating user with ID ${req.params.id}` });
});

// 5. DELETE → Remove resource.
app.delete("/users/:id", (req, res) => {
    res.json({ message: `Deleting user with ID ${req.params.id}` });
});

// App listening on port 5000:
app.listen(5000, () => console.log("Server running on port 5000"));
