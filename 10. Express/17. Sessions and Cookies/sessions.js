// 🧠 SESSION MANAGEMENT IN EXPRESS

// Why we need sessions:
// HTTP is a stateless protocol — the server doesn’t remember who sent what request.
// To identify a logged-in user across multiple requests (like from /login → /profile),
// we use sessions. Each session is stored on the server and identified by a unique cookie
// sent to the client (browser or API client).

// -----------------------------------------------------

const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

// -----------------------------------------------------
// 🧩 Middleware to parse incoming form data (POST requests)
app.use(express.urlencoded({ extended: true }));

// -----------------------------------------------------
// ⚙️ Configure and enable session middleware
app.use(
  session({
    secret: "mysecret",              // Used to sign the session ID cookie (keep private)
    resave: false,                   // Don’t save session again if nothing changed
    saveUninitialized: false,        // Don’t create empty sessions for new visitors
    cookie: { maxAge: 5 * 60 * 1000 } // Cookie lifetime → 5 minutes
  })
);

// -----------------------------------------------------
// 🏠 Route 1: Serve login form (GET)
app.get("/login", (req, res) => {
  // Sends a simple HTML form for login (from views/form.html)
  res.sendFile(path.join(__dirname, "views", "form.html"));
});

// -----------------------------------------------------
// 🔐 Route 2: Handle login form submission (POST)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Normally, you would validate these credentials from a database
  if (username && password) {
    // If valid → store user info in session
    req.session.username = username;
    req.session.isLoggedIn = true;

    return res.status(200).json({
      success: true,
      message: "✅ Logged in successfully. Session started!"
    });
  }

  // Invalid input or credentials
  return res.status(401).json({
    success: false,
    message: "❌ Unauthorized user. Please try again."
  });
});

// -----------------------------------------------------
// 👤 Route 3: Access profile data (GET)
app.get("/profile", (req, res) => {
  const isLoggedIn = req.session.isLoggedIn;

  if (isLoggedIn) {
    // Access session data stored at login
    return res.status(200).json({
      success: true,
      message: `👋 Welcome ${req.session.username}!`
    });
  }

  // If no valid session exists
  return res.status(401).json({
    success: false,
    message: "⚠️ Unauthorized user. Please log in first."
  });
});

// -----------------------------------------------------
// 🚪 Route 4: Logout and destroy session (GET)
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) throw err;

    return res.status(200).json({
      success: true,
      message: "👋 User logged out successfully. Session destroyed!"
    });
  });
});

// -----------------------------------------------------
// 🚀 Start the server
app.listen(5000, () => {
  console.log("✅ App listening on port 5000");
});

// -----------------------------------------------------
// 🧾 Summary Notes:
//
// 1️⃣ express-session creates a unique session for each user.
// 2️⃣ Session data is stored on the server (in memory by default).
// 3️⃣ A session ID cookie (connect.sid) is sent to the client.
// 4️⃣ The client sends this cookie with each request → identifies the session.
// 5️⃣ Session ends when: 
//    - Cookie expires (maxAge)
//    - You call req.session.destroy()
//    - Server restarts (unless persistent store like Redis/Mongo is used).
//
// 💡 In real-world apps, use a session store (e.g., connect-mongo) so sessions persist
// even if your Node.js server restarts.
