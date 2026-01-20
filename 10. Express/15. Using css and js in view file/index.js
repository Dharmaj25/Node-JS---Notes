//When we want to use external css and js code in a view file in express project, then it cannot be done by directly importing the files in the required view file.
// For this, we need to statically server the files using express.static() inbuilt function inside global middleware app.use().
// We can server the entire folder statically which contains the js and css files, and then they can be used inside the view files.

const express = require("express");
const path = require("path");

const app = express();

// Serve entire assets folder statically
app.use(express.static(path.join(__dirname, "assets")));

app.get("/home", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "view.html"));
});

app.listen(5000, () => {
    console.log("App listening on port 5000");
});
