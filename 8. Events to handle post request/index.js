// Events can also be used to handle incoming data from POST/PUT requests.
// In Node.js, request body data doesn't come all at once—it arrives in chunks.
// To handle this, we use two events provided by the 'req' object in the createServer() method of the HTTP module:

// 1. req.on("data", callback(chunk) => {})
//    -> Triggered when a new chunk of data arrives.
//    -> We append all chunks together to form the full request body.

// 2. req.on("end", callback() => {})
//    -> Triggered when all chunks are received.
//    -> Here we parse and process the complete data.

const http = require("http");

const server = http.createServer((req,res) => {
    if(req.method === "POST"){
        let data = "";

        req.on("data" , (chunk) => {
            data += chunk.toString();
        });

        req.on("end" , () => {
        console.log("Data sent by user: ", JSON.parse(data));
            res.end("Data Recieved");
        })
    } 
    else{
        res.end("Please send a POST Request");
    }
});

server.listen("5000" , () => {
    console.log("Listening on port 5000")    
})
