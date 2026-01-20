// The respoonse sent to client can be manipulated at server side before sending it.
// We have vairous in-built methods available for this in createServer() functions "res" object.
// Here is a list of the functions that can be used for the task:

// 1. write() : Writes data to the response body.
//            : Can be called multiple times

// 2. end() : Signals that response is finished.
//          : Optionally sends a final chunk of data before closing


//3. writeHead : Sets response status code and response header in one go. Can set multiple header data in one go, passed as an object to the method.

//4. setHeaeder: Sets one header at a time. Accepts the key-value for that particular header.

const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        // setting headers with writeHead and setHeader method:sss
        res.setHeader("custom-header", "custom-data");
        res.writeHead(200, { "Content-Type": "application/json" });

        // write chunks with write()
        res.write("This is appended data 1.");
        res.write("This is appended data 2");

        // end response
        res.end("Request Ended");
    }
    else{
        res.writeHead(404);
        res.end("Invalid URL");
    }

});

server.listen(5000, () => {
    console.log("Server listening on 5000");
});