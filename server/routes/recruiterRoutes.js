const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const { getRecruiterProfile, updateRecruiterProfile } = require("../controllers/recruiterController");

const router = express.Router();

router.use(protect, authorize("recruiter"));

router.get("/profile", getRecruiterProfile);
router.put("/profile", updateRecruiterProfile);

module.exports = router;
