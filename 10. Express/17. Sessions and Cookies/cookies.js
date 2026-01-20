// In Express, cookies are small pieces of data stored on the client’s browser.
// They help the server remember information about the user — like preferences, sessions, or login state.
// By default, Express cannot read cookies directly, so we use a middleware called `cookie-parser`.

// --------------------------------------------------
// 1️⃣ Import and initialize required modules
// --------------------------------------------------
const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// The cookie-parser middleware allows Express to read cookies from incoming requests
app.use(cookieParser());

// --------------------------------------------------
// 2️⃣ Route to set cookies
// --------------------------------------------------
// `res.cookie("key", "value")` is used to set cookies on the client’s browser.
// Optional settings like maxAge, httpOnly, and secure can also be added if needed.
app.get("/", (req, res) => {
  res.cookie("theme", "dark");
  res.cookie("name", "Dharmaj");

  return res.status(200).json({
    success: true,
    message: "Cookies set successfully",
  });
});

// --------------------------------------------------
// 3️⃣ Route to get cookies
// --------------------------------------------------
// Once cookies are set, they are sent back automatically with each request.
// We can access them using `req.cookies` (provided by cookie-parser).
app.get("/get", (req, res) => {
  res.send(`Theme : ${req.cookies.theme}`);
});

// --------------------------------------------------
// 4️⃣ Start the server
// --------------------------------------------------
app.listen(5000, () => {
  console.log("App listening on port 5000");
});

// --------------------------------------------------
// 🧠 Summary Notes:
// --------------------------------------------------
// ✅ Use `res.cookie()` → to set cookies in client’s browser
// ✅ Use `req.cookies` → to read cookies sent by the browser
// ✅ Must use `cookie-parser` middleware for Express to understand cookies
// ✅ Cookies are automatically stored in the browser and sent with each request
