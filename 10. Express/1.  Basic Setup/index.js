// To setup a server using express, we just need to import and call it like this:

const express = require("express");

const app = express();  //Server creation code


//Now, we can define the routes that we want for our application using app.get() , app.post(), etc methods like this:

app.get("/", (req,res) => {
    res.send("Get Request Recieved")
});

app.post("/", (req, res) => {
    res.send("Post Request Recieved")
});

// Make the server listen on port 5100
app.listen(5100, () => {
    console.log("Server Listening on 5100");
});