//Model class that fetches user's data from 3rd party API and returns it:
//Just for demonstration purpose, we are fetching data from 3rd party API, but generally this is done using Databases
// Also, this demonstration is done with Class-based approach, but can also be done using functional approach.

class UserModel {
    async getData() {
        const response = await fetch("https://dummyjson.com/users");
        if (response.ok) {
            const data = await response.json();
            return {
                status: "success",
                data: data.users  // return actual array
            };
        } else {
            return {
                status: "error",
                data: []
            };
        }
    }
}

module.exports = UserModel;
