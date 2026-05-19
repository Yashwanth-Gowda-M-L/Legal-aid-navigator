const jwt = require("jsonwebtoken");
const User = require("../models/User");

const getToken = (req) => {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) {
    return header.split(" ")[1];
  }
  return null;
};

const verifyToken = async (req) => {
  const token = getToken(req);
  if (!token) {
    return null;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET || "local_dev_secret_change_me");
  const user = await User.findById(decoded.id).select("-password");
  return user || null;
};

const protect = async (req, res, next) => {
  try {
    const user = await verifyToken(req);
    if (!user) {
      res.status(401);
      throw new Error("Not authorized. Please log in.");
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    next(error);
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    req.user = await verifyToken(req);
  } catch (error) {
    req.user = null;
  }
  next();
};

module.exports = { protect, optionalAuth };
