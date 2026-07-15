const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const { saveJob, unsaveJob, getSavedJobs } = require("../controllers/savedJobController");

const router = express.Router();

router.use(protect, authorize("user"));

router.get("/", getSavedJobs);
router.post("/:jobId", saveJob);
router.delete("/:jobId", unsaveJob);

module.exports = router;
