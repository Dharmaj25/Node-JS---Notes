//Custom Validations is one way of adding validations to an incoming request.
//Used to validate weather the body/params/query in the request are valid or not by defining custom checks.
//Can be seen with the following example:

const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true})); //Makes the request body parsable using req.body

app.post("/add-user" , (req, res) => {
    const {username = "", email = "", password = ""} = req.body;

    //Name Validation:
    if(!username || username.length < 3){
        return res.status(400).send("Username must be atleast 3 characters long")
    }

    //Email Validation:
    if(!email || !email.includes("@")){
        return res.status(400).send("Invalid Email Address")
    }

    //Password Validation:
    if(!password || password.length < 8){
        return res.status(400).send("Password must contain atleast 8 characters");
    }

    res.status(200).send("Form Submitted Successfully");
});

app.listen(5200 , () => {
    console.log("Server Listening on 5200");
})

