// 📌 Serving Files in Express.js

/*
    ✅ To "serve a file" means to send static content (HTML, CSS, JS, images, etc.)
       in response to a client request.

    ✅ Express provides THREE main ways to serve files:
*/


// ------------------------------------------------------
// 1. Serving a folder using express.static()
// ------------------------------------------------------

/*
    - Entire folder is served.
    - Files inside become directly accessible by their names.
    - Example: If "test.html" is inside "assets", it is available at:
               http://localhost:5000/test.html
*/

const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "../../assets")));


// ------------------------------------------------------
// 2. Serving a single file using res.sendFile()
// ------------------------------------------------------

/*
    - Send one specific file as response.
    - Example: Send "about.html" on hitting "/about".
*/

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "../../assets/about.html"));
});


// ------------------------------------------------------
// 3. Sending HTML directly using res.send()
// ------------------------------------------------------

/*
    - Instead of a file, you can send HTML markup as string.
    - Not commonly used in production (better to use templates or static files),
      but useful for testing or small responses.
*/

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Home Page</h1>
    <p>This is served using res.send() with raw HTML</p>
  `);
});


// ------------------------------------------------------
// Extra: Mounting Static Files Under a Route Prefix
// ------------------------------------------------------

/*
    - By default, static files are served from root ("/").
    - You can mount them under a custom route for clarity.
    - Example: "test.html" will be available at:
               http://localhost:5000/static/test.html
*/

app.use("/static", express.static(path.join(__dirname, "../../assets")));


// ------------------------------------------------------
// Start Server
// ------------------------------------------------------

app.listen(5000, () => {
  console.log("Listening on port 5000");
});


/*
    ------------------------------------------------------
    Summary:
    ------------------------------------------------------
    - express.static() → serve entire folder.
    - res.sendFile()   → serve one specific file.
    - res.send()       → send raw HTML (string).
    - Can also mount static folders under custom routes.
    - Always use __dirname + path.join() for safe absolute paths.
*/
