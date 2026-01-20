const express = require("express");
const expressEjsLayouts = require("express-ejs-layouts");

const app = express();

//Using ejs as view engine and setting the path for views folder:
app.set("view engine", "ejs");
app.set("views", "./views");

//Using ejs-layouts:
app.use(expressEjsLayouts);

//Setting path for layout file:
app.set("layout", "layout/main"); //Looks for layouts/main.ejs file in views folder

app.get("/", (req, res) => {
    res.render("home");
});

app.get("/about",(req,res) => {
    res.render("about");
});

app.get('/contact' , (req,res) => {
    res.render("contact");
});

app.use((req,res) => {
    res.render("not-found");
})

app.listen(5001, () =>{
    console.log("App listening on 5001 port");   
})