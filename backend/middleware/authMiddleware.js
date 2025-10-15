const jwt = require("jsonwebtoken");
const tokenBlacklist = new Set();

exports.authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) return res.status(401).json({ msg: "No token" });

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ msg: "Bad token format" });
  }

  const token = parts[1];
  if (tokenBlacklist.has(token)) {
    return res.status(401).json({ msg: "Token revoked" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token invalid" });
  }
};

exports.tokenBlacklist = tokenBlacklist;
