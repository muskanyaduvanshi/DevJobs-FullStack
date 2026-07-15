const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Recruiter = require("../models/Recruiter");
const Admin = require("../models/Admin");

const modelByRole = {
  user: User,
  recruiter: Recruiter,
  admin: Admin,
};

// Verifies the JWT, loads the matching account (user/recruiter/admin) and
// attaches it to req.account (+ req.userRole) for downstream handlers.
const protect = async (req, res, next) => {
  try {
    let token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const Model = modelByRole[decoded.role];
    if (!Model) {
      return res.status(401).json({ success: false, message: "Not authorized, invalid role" });
    }

    const account = await Model.findById(decoded.id);
    if (!account) {
      return res.status(401).json({ success: false, message: "Not authorized, account not found" });
    }

    req.account = account;
    req.userRole = decoded.role;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Not authorized, token failed" });
  }
};

// Restricts a route to one or more roles, e.g. authorize("admin", "recruiter")
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.userRole || !roles.includes(req.userRole)) {
      return res.status(403).json({
        success: false,
        message: `Access denied for role: ${req.userRole || "unknown"}`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
