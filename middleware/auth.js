const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ error: "Unauthorized - no token provided" });
    }

    const token = authHeader.replace("Bearer ", "");
    const secret = process.env.JWT_SECRET || "default-secret-key";

    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Unauthorized - invalid token" });
  }
};

module.exports = authMiddleware;
