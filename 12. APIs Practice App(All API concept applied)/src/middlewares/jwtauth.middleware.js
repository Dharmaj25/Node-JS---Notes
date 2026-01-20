import jwt from "jsonwebtoken";

export const jwtAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Token is missing"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "Z4dxtB0miM");

    //This line adds the payload to requst, so if user info needs to use my next function, can use.
    req.user = decoded; // optional but recommended

    next();
  } catch (err) {
    return res.status(401).json({
      status: "error",
      message: "Invalid token"
    });
  }
};
