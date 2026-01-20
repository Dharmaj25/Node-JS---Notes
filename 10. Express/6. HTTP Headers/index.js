// Headers are key-value pairs sent along with the request and response.
// They are not the body of the request; instead, they contain metadata such as:
// - Who sent the request?
// - What is the format of the request?
// - Is the client authorized?
// - How should the response be interpreted?

// There are two main types of headers:

// 1. Request Headers:
//    - Sent by the client to the server.
//    - Provide information about the client and the request being made.
//    - Examples:
//        • Content-Type: Tells the server the format of the request body (e.g., application/json).
//        • Authorization: Used to send authentication/authorization tokens.
//        • User-Agent: Identifies the client (browser, app, etc.).
//        • Accept: Specifies the type of response the client expects (e.g., JSON, HTML).

// 2. Response Headers:
//    - Sent by the server back to the client.
//    - Provide information about the server and the response.
//    - Examples:
//        • Content-Type: Tells the client the format of the response (e.g., text/html, application/json).
//        • Set-Cookie: Sends cookies from the server to the client.
//        • Cache-Control: Provides caching policies for the client.
//        • Access-Control-Allow-Origin: Defines which domains are allowed for cross-origin requests (CORS).

// Summary:
// - Request Headers → Client → Server (metadata about the request).
// - Response Headers → Server → Client (metadata about the response).
