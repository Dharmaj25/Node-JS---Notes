// Importing necessary modules
const express = require("express");
const { body, validationResult } = require("express-validator");

// Initialize an Express application
const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

/* 
=====================================================================
🧩 What is Express Validator?

Express Validator is a middleware library for Express.js
that helps us validate and sanitize user input coming
from the request body, query parameters, or URL parameters.

Without it, we'd have to manually write checks like:
if (!email.includes("@")) { ... }

With Express Validator, we just define validation "rules"
and let it handle the validation logic for us.
=====================================================================
*/

/* 
=====================================================================
🧠 Step 1: Define validation rules

Here we define the rules for each field that needs validation.
Each rule checks the incoming request body for specific conditions.

- `body("field")`: targets a field in req.body
- `.notEmpty()`: ensures field is not empty
- `.isEmail()`: ensures valid email format
- `.isLength({min: 6})`: ensures password length is at least 6
- `.withMessage()`: custom error message when rule fails
=====================================================================
*/
const userValidationRules = [
  body("email")
    .notEmpty().withMessage("Email cannot be empty")
    .isEmail().withMessage("Email must be valid"),

  body("password")
    .notEmpty().withMessage("Password cannot be empty")
    .isLength({ min: 6 }).withMessage("Password should contain minimum 6 characters"),

  body("username")
    .notEmpty().withMessage("Username cannot be empty")
];

/* 
=====================================================================
🧩 Step 2: Define the route and use validation rules as middleware

When a POST request hits `/adduser`, Express Validator will:
1️⃣ Run all the rules from `userValidationRules`
2️⃣ Collect all validation results
3️⃣ Pass control to our callback function
=====================================================================
*/
app.post("/adduser", userValidationRules, (req, res) => {

  /* 
  =====================================================================
  🧩 Step 3: Extract validation results

  `validationResult(req)` collects the results of all the rules
  that were run. It returns an object that tells us whether
  validation passed or failed.
  =====================================================================
  */
  const errors = validationResult(req);

  /* 
  =====================================================================
  🧩 Step 4: If there are validation errors, send a 400 response

  - `!errors.isEmpty()` → means at least one rule failed
  - `errors.array()` → returns an array of all validation errors
  =====================================================================
  */
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      data: null,
      errors: errors.array()  // contains details of failed fields
    });
  }

  /* 
  =====================================================================
  🧩 Step 5: If validation passes, continue normal logic

  Here we would typically add the user to a database.
  For now, we’re just sending a success response.
  =====================================================================
  */
  return res.status(201).json({
    success: true,
    message: "User added successfully",
    data: null,
    errors: null
  });
});

/* 
=====================================================================
🧩 Step 6: Start the Express server on port 5000
=====================================================================
*/
app.listen(5000, () => {
  console.log("App listening on port 5000");
});
