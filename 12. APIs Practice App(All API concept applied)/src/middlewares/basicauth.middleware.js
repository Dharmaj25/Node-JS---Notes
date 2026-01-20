// This middleware implements Basic Authentication
// Credentials are sent in request headers as Base64 encoded string
// Example:
// Authorization: Basic QWxhZGRpbjpvcGVuc2VzYW1l

import { UserModel } from "../features/users/user.model.js";

export const basicAuthenticator = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      status: "error",
      message: "Authorization header missing"
    });
  }

  // authHeader = "Basic base64String"
  const base64Credentials = authHeader.split(" ")[1];

  const decodedCredentials = Buffer
    .from(base64Credentials, "base64")
    .toString("utf-8");

  // decodedCredentials = "email:password"
  const [email, password] = decodedCredentials.split(":");

  const allUsers = UserModel.getAll();

  const userExists = allUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!userExists) {
    return res.status(401).json({
      status: "error",
      message: "Invalid credentials"
    });
  }

  next();
};
