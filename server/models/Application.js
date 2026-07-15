const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Interview Scheduled",
        "Rejected",
        "Selected",
      ],
      default: "Applied",
    },
    resumeSnapshot: {
      fileName: { type: String, default: "" },
      filePath: { type: String, default: "" },
    },
    appliedDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// a user may only apply to a given job once
ApplicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });

module.exports = mongoose.model("Application", ApplicationSchema);
