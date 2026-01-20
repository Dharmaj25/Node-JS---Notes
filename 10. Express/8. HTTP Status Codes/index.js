// HTTP Status Codes
// Status codes are 3-digit numbers sent by the server in response to a client’s request.
// They indicate the result of the request (success, failure, redirection, etc.).

// Categories of Status Codes:

// 1xx → Informational
//   - Request received, still processing. Rarely used directly by developers.
//   - Example: 100 Continue → Tells client "go ahead, I’m ready to receive the rest".

// 2xx → Success
//   - Request was successfully received, understood, and processed.
//   - Common examples:
//       • 200 OK → Standard success response.
//       • 201 Created → Resource successfully created (like user created after POST).
//       • 204 No Content → Success but no response body (useful for DELETE requests).

// 3xx → Redirection
//   - Client must follow another URL to get the resource. Browser handles this automatically.
//   - Common examples:
//       • 301 Moved Permanently → Resource moved to a new URL, client should update bookmarks.
//       • 302 Found → Temporary redirection, client should use the original URL again next time.
//       • 304 Not Modified → Resource is cached in the client’s browser, no need to download again.
//   - Why it matters: Saves bandwidth, improves performance, and helps SEO (301/302).

// 4xx → Client Errors
//   - Problem with the client’s request (syntax, authentication, permissions, etc.).
//   - Common examples:
//       • 400 Bad Request → Invalid syntax or missing parameters in request.
//       • 401 Unauthorized → Authentication required or failed (wrong/missing token).
//       • 403 Forbidden → Authenticated but not allowed (no permission for this resource).
//       • 404 Not Found → Resource does not exist.
//       • 409 Conflict → Request conflicts with server’s current state (e.g., duplicate record).

// 5xx → Server Errors
//   - Request was valid, but server failed to process it. Problem is on server side.
//   - Common examples:
//       • 500 Internal Server Error → Generic server-side error (bug in code, crash, etc.).
//       • 502 Bad Gateway → One server (gateway) got an invalid response from upstream server.
//           -> Upstream server = the server your server depends on to fetch/process data.
//           -> Example: Your Express server talks to another API/database, and that API fails.
//       • 503 Service Unavailable → Server is down, overloaded, or under maintenance.
//       • 504 Gateway Timeout → Gateway waited too long for upstream server’s response.
//           -> Example: Your Express app calls a slow API that didn’t respond in time.

// Summary:
// - 1xx → Info
// - 2xx → Success
// - 3xx → Redirection (client/browser may need to fetch resource from another location)
// - 4xx → Client error (wrong request, bad token, not allowed, resource missing)
// - 5xx → Server error (server crashed, upstream failed, server overloaded)
