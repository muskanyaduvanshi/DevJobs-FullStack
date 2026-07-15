const bcrypt = require("bcrypt");
const User = require("../models/User");
const Recruiter = require("../models/Recruiter");
const Admin = require("../models/Admin");
const generateToken = require("../utils/generateToken");

const SALT_ROUNDS = 10;

const sanitizeUser = (doc) => {
  const obj = doc.toObject();
  delete obj.password;
  return obj;
};

// ---------- USER ----------

// @route POST /api/auth/register
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email is already registered" });
    }

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, password: hashed });

    const token = generateToken(user._id, "user");
    res.status(201).json({ success: true, token, role: "user", user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/auth/login
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const token = generateToken(user._id, "user");
    res.json({ success: true, token, role: "user", user: sanitizeUser(user) });
  } catch (err) {
    next(err);
  }
};

// ---------- RECRUITER ----------

// @route POST /api/auth/recruiter/register
const registerRecruiter = async (req, res, next) => {
  try {
    const { name, email, password, companyName, companyWebsite } = req.body;

    const existing = await Recruiter.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ success: false, message: "Email is already registered" });
    }

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);
    const recruiter = await Recruiter.create({
      name,
      email,
      password: hashed,
      companyName,
      companyWebsite,
    });

    const token = generateToken(recruiter._id, "recruiter");
    res.status(201).json({
      success: true,
      token,
      role: "recruiter",
      recruiter: sanitizeUser(recruiter),
    });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/auth/recruiter/login
const loginRecruiter = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const recruiter = await Recruiter.findOne({ email: email.toLowerCase() }).select("+password");
    if (!recruiter) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const match = await bcrypt.compare(password, recruiter.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const token = generateToken(recruiter._id, "recruiter");
    res.json({ success: true, token, role: "recruiter", recruiter: sanitizeUser(recruiter) });
  } catch (err) {
    next(err);
  }
};

// ---------- ADMIN ----------

// @route POST /api/auth/admin/login
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    const token = generateToken(admin._id, "admin");
    res.json({ success: true, token, role: "admin", admin: sanitizeUser(admin) });
  } catch (err) {
    next(err);
  }
};

// ---------- SHARED ----------

// @route GET /api/auth/me  (any role)
const getMe = async (req, res) => {
  res.json({ success: true, role: req.userRole, account: sanitizeUser(req.account) });
};

module.exports = {
  registerUser,
  loginUser,
  registerRecruiter,
  loginRecruiter,
  loginAdmin,
  getMe,
};
