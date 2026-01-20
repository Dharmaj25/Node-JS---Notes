//When submitting a form to a route, and if the request is a request where data is being sent in the body, i.e. POST request.
//Then, we need to handle it before letting it actually reach the route definition, so that it can be parsed easily.
//For this, generally we use express's inbuilt method express.urlencoded() in the global middleware, app.use().
//This enables the parsing of data using req.body in the route definition for us.
//Exmple:

const express = require("express");
const path = require("path");
const app = express();


//Enabling Form-Data Parsing:
app.use(express.urlencoded({extended : true})); 

app.get("/", (req,res) => {
    res.sendFile(path.join(__dirname, "user-form.html"));
})

app.post("/add-user" , (req,res) => {
    res.end(JSON.stringify(req.body));
});

app.listen(5002 , () => {
    console.log("App Listening on 5002")
})