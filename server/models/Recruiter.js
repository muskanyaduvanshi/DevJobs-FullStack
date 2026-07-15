const mongoose = require("mongoose");

const RecruiterSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ["recruiter"], default: "recruiter" },
    companyName: { type: String, required: true, trim: true },
    companyWebsite: { type: String, default: "" },
    companyLogo: { type: String, default: "" },
    isApproved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recruiter", RecruiterSchema);
