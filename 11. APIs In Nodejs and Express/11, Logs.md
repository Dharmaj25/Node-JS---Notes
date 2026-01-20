# Logger in Node.js

## What is Logging?

Logging is the process of **recording events, requests, and errors** that occur while an application is running.

In Node.js applications, logs help us understand:
- What requests are coming to the server
- How the server is responding
- When errors occur
- How the application behaves in production

Logs are usually written to:
- Console
- Files
- External log management systems

---

## Why Do We Need Logging?

Logging is important for:

1. **Debugging**
   - Identify bugs and unexpected behavior
   - Understand what happened before an error occurred

2. **Monitoring**
   - Track request volume
   - Check response times
   - Detect slow or failing endpoints

3. **Auditing & Traceability**
   - Know who accessed which endpoint
   - Track IP addresses and clients

4. **Production Visibility**
   - In production, you cannot use `console.log` freely
   - Logs become the main source of truth

---

## What Should a Request Log Contain?

Essential fields for a request log:

- Timestamp → When the request happened
- HTTP Method → GET, POST, PUT, DELETE
- URL → Requested endpoint
- Status Code → Response status
- Response Time → Time taken to process request
- IP Address → Client IP
- User-Agent → Client details (browser/app)

Example log line:
**2025-12-25T18:45:10.123Z | GET | /api/users | 200 | 15ms | ::1 | Mozilla/5.0**


---

## Logger Middleware in Express (No Third-Party)

A logger middleware runs for every request and logs details **after the response is sent**.

### Folder Structure
src/
├── middlewares/
│ └── logger.middleware.js
├── logs/
│ └── access.log
└── app.js

---

## Logger Middleware Code

```js
import fs from "fs";
import path from "path";

const logDir = path.join(process.cwd(), "src/logs");
const logFile = path.join(logDir, "access.log");

// Ensure logs directory exists, if not create it syncronously
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

export const logger = (req, res, next) => {
  const start = Date.now();

  // Register callback to run after response finishes
  res.on("finish", () => {
    const duration = Date.now() - start;

    const log = [
      new Date().toISOString(),
      req.method,
      req.originalUrl,
      res.statusCode,
      `${duration}ms`,
      req.ip,
      req.headers["user-agent"]
    ].join(" | ") + "\n";

    fs.appendFile(logFile, log, (err) => {
      if (err) console.error("Log write failed:", err);
    });
  });

  // Allow request to continue to routes
  next();
};

```

## Why Use `res.on("finish")`?

- Ensures the **final status code** is available
- Measures **actual response time**
- Runs **after the response is sent** to the client
- Does **not block** the request
- The middleware **registers a callback**, it does not wait

---

## Why `next()` is Required?

- The logger middleware **does not send a response**
- `next()` allows the request to reach **route handlers**
- Logging happens **later** via the `finish` event

### Without `next()`:

- Request will **hang**
- No response will be sent
- `finish` event will **never fire**

---

## Best Practices

- Always log **after response completion**
- Keep logs **single-line and structured**
- Do not use `*` paths or relative paths
- Resolve paths using `process.cwd()`
- Avoid **blocking** file operations
- Separate **access logs** and **error logs** in large applications

---

## Interview One-Liner

> Logging is used to track requests, responses, and errors in a Node.js application.  
> A logger middleware logs request details after the response finishes using the `finish` event to ensure accuracy.
