const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const {
  registerUser,
  loginUser,
  registerRecruiter,
  loginRecruiter,
  loginAdmin,
  getMe,
} = require("../controllers/authController");

const router = express.Router();

const registerValidators = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("A valid email is required"),
  body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) throw new Error("Passwords do not match");
    return true;
  }),
];

const loginValidators = [
  body("email").isEmail().withMessage("A valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

// User
router.post("/register", registerValidators, validate, registerUser);
router.post("/login", loginValidators, validate, loginUser);

// Recruiter
router.post(
  "/recruiter/register",
  [...registerValidators, body("companyName").trim().notEmpty().withMessage("Company name is required")],
  validate,
  registerRecruiter
);
router.post("/recruiter/login", loginValidators, validate, loginRecruiter);

// Admin
router.post("/admin/login", loginValidators, validate, loginAdmin);

// Shared
router.get("/me", protect, getMe);

module.exports = router;
