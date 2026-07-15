const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
} = require("../controllers/jobController");

const router = express.Router();

// Public
router.get("/", getJobs);

// Recruiter-only listing of their own jobs (must precede /:id)
router.get("/recruiter/mine", protect, authorize("recruiter"), getMyJobs);

router.get("/:id", getJobById);

// Recruiter or Admin
router.post("/", protect, authorize("recruiter", "admin"), createJob);
router.put("/:id", protect, authorize("recruiter", "admin"), updateJob);
router.delete("/:id", protect, authorize("recruiter", "admin"), deleteJob);

module.exports = router;
