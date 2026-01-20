let users = [{
    id: 1,
    name: "John Doe",
    email: "johndoe@gmail.com",
    password: "johndoe2504"
}];

export class UserModel {

    constructor(name, email, password) {
        this.id = users.length + 1,
            this.name = name,
            this.password = password
        this.email = email;
    }

    create(data) {
        const { name, email, password } = data;
        const newUser = new UserModel(name,email,password);
        users.push(newUser);
        return newUser;
    }

    validate(data){
        const {email,password} = data;
        const userFound = users.find((u) => u.email === email && u.password === password);
        return userFound;
    }

    static getAll(){
        return users;
    }
}