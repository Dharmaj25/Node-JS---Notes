//Controller class.
//This is the class whose metho that runs directly for the first time when the route is accessed by user.
//It pulls the data from the model, which has already fetched the data from DB or from the 3rd party API.
//Then it passes this data forward to the view, where this data is parsed/loop-through, then shown on screen to user.
// This is just a demonstration that we are using class here, we can also use functional approach.

const UserModel = require("../model/user.model");

class UserController {
    constructor() {
        this.usermodel = new UserModel();
    }

    async showUsers(req, res) {
        const users = await this.usermodel.getData();
        res.render("users", { users: users.data });
    }
}

module.exports = UserController;
