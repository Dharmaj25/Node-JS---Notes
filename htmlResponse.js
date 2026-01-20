const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    let file = fs.readFileSync("./assets/index.html");
    file = file.toString();
    res.end(file);
});

server.listen(5001, () => {
    console.log("Listening on 5001");
})