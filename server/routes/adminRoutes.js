const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  getStats,
  getUsers,
  deleteUser,
  getRecruiters,
  deleteRecruiter,
  getAllJobsAdmin,
  getAllApplications,
} = require("../controllers/adminController");
const { updateApplicationStatus } = require("../controllers/applicationController");

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/stats", getStats);

router.get("/users", getUsers);
router.delete("/users/:id", deleteUser);

router.get("/recruiters", getRecruiters);
router.delete("/recruiters/:id", deleteRecruiter);

router.get("/jobs", getAllJobsAdmin);

router.get("/applications", getAllApplications);
router.put("/applications/:id/status", updateApplicationStatus);

module.exports = router;
