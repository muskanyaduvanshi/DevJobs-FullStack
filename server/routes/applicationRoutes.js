const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  applyToJob,
  getMyApplications,
  getApplicationStatusForJob,
  getApplicantsForJob,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const router = express.Router();

// User
router.post("/:jobId", protect, authorize("user"), applyToJob);
router.get("/mine", protect, authorize("user"), getMyApplications);
router.get("/status/:jobId", protect, authorize("user"), getApplicationStatusForJob);

// Recruiter / Admin
router.get("/job/:jobId", protect, authorize("recruiter", "admin"), getApplicantsForJob);
router.put("/:id/status", protect, authorize("recruiter", "admin"), updateApplicationStatus);

module.exports = router;
