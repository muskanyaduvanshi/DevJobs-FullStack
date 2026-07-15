const jwt = require("jsonwebtoken");

// Generic token generator. `role` is embedded so a single JWT secret can
// serve users, recruiters and admins while still being role-scoped.
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

module.exports = generateToken;
