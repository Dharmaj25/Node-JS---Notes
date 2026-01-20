const express = require("express");
const UserController = require("./controller/user.controller");

const app = express();
const usercontroller = new UserController();

app.set("view engine", "ejs");
app.set("views", "./view");

app.get("/usersdata", (req, res) => usercontroller.showUsers(req, res));

app.listen(5000, () => {
    console.log("App listening on Port 5000");
});