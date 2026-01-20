const http = require('http');


//Creating server
const server = http.createServer((req, res) => {
    let url = req.url;
    switch (url) {
        case "/":
            res.end("Welcome to Home Page");
            break;
        case "/about":
            res.end("Welcome to About Page");
            break;
        case "/login":
            res.end("Welcome to Login Page");
            break;
        default:
            res.end("404 Not Found");
            break;
    }
});

//Listining:
server.listen(5000, () => {
    console.log("Server is Listening on port 5000");
})
