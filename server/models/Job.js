const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    position: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    logo: { type: String, default: "" },
    logoBackground: { type: String, default: "#FFFFFF" },
    website: { type: String, default: "" },
    location: { type: String, required: true, trim: true },
    contract: {
      type: String,
      enum: ["Full Time", "Part Time", "Contract", "Internship"],
      default: "Full Time",
    },
    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On Site"],
      default: "On Site",
    },
    category: { type: String, default: "General", trim: true },
    experience: { type: String, default: "Not specified" },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    description: { type: String, required: true },
    requirements: {
      content: { type: String, default: "" },
      items: { type: [String], default: [] },
    },
    role: {
      content: { type: String, default: "" },
      items: { type: [String], default: [] },
    },
    skills: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    applicationDeadline: { type: Date },
    company_info: {
      description: { type: String, default: "" },
      industry: { type: String, default: "" },
      headquarters: { type: String, default: "" },
      employeeCount: { type: String, default: "" },
      companySize: { type: String, default: "" },
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Recruiter",
      default: null,
    },
    isActive: { type: Boolean, default: true },
    postedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

JobSchema.index({
  position: "text",
  company: "text",
  location: "text",
  category: "text",
});

module.exports = mongoose.model("Job", JobSchema);
