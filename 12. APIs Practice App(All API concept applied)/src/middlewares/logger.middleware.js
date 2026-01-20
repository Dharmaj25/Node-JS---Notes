import path from "path";
import fs from "fs";

const logDir = path.join(process.cwd(), "src/logs");
const logFile = path.join(logDir, "access.logs.txt");


//If log directory doesn't exist then create it:
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

export const logger = (req, res, next) => {
  const start = Date.now();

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

  next();
};